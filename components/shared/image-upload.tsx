"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Upload, X } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

interface ImageUploadProps {
  value: string[];
  onChange: (value: string[]) => void;
  maxImages?: number;
  className?: string;
  disabled?: boolean;
  folder?: string;
}

export function ImageUpload({
  value = [],
  onChange,
  maxImages = 5,
  className,
  disabled = false,
  folder = "fresas_products",
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (disabled || isUploading) return;

      const files = Array.from(e.dataTransfer.files);
      await uploadFiles(files);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [disabled, isUploading, value, maxImages, folder],
  );

  const handleFileInput = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled || isUploading || !e.target.files) return;

      const files = Array.from(e.target.files);
      await uploadFiles(files);

      // Reset input para permitir selecionar o mesmo arquivo novamente
      e.target.value = "";
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [disabled, isUploading, value, maxImages, folder],
  );

  const uploadFiles = async (files: File[]) => {
    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} não é uma imagem válida`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} excede o limite de 5MB`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const remainingSlots = maxImages - value.length;
    const filesToUpload = validFiles.slice(0, remainingSlots);

    if (filesToUpload.length === 0) {
      toast.error(`Limite de ${maxImages} imagens atingido`);
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const uploadedUrls: string[] = [];
      const totalFiles = filesToUpload.length;

      for (let i = 0; i < filesToUpload.length; i++) {
        const file = filesToUpload[i];
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Erro ao fazer upload");
        }

        const data = await response.json();
        uploadedUrls.push(data.url);

        // Atualizar progresso
        setUploadProgress(Math.round(((i + 1) / totalFiles) * 100));
      }

      onChange([...value, ...uploadedUrls]);
      toast.success(
        `${uploadedUrls.length} imagem(s) carregada(s) com sucesso`,
      );
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao fazer upload das imagens",
      );
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const removeImage = async (index: number) => {
    const imageUrl = value[index];

    // Remover localmente primeiro para UX rápida
    const newImages = value.filter((_, i) => i !== index);
    onChange(newImages);

    // Tentar deletar do Cloudinary (não bloquear se falhar)
    try {
      // Extrair public_id da URL do Cloudinary (fresas_products ou fresas_avatars)
      const match = imageUrl.match(/\/(fresas_(?:products|avatars))\/([^.]+)/);
      if (match) {
        await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId: `${match[1]}/${match[2]}` }),
        });
      }
    } catch (error) {
      console.error("Error deleting image from Cloudinary:", error);
      // Não mostrar erro ao usuário pois a imagem já foi removida localmente
    }
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= value.length) return;
    const newImages = [...value];
    const [moved] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, moved);
    onChange(newImages);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Área de upload */}
      <div
        className={cn(
          "relative rounded-lg border-2 border-dashed transition-colors",
          dragActive ? "border-red-500 bg-red-50" : "border-gray-300",
          disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:border-red-400",
          value.length >= maxImages && "hidden",
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <label className="flex flex-col items-center justify-center py-10 cursor-pointer">
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileInput}
            disabled={disabled || isUploading || value.length >= maxImages}
          />

          {isUploading ? (
            <div className="flex flex-col items-center">
              <Loader2 className="h-10 w-10 text-red-500 animate-spin" />
              {uploadProgress > 0 && (
                <div className="mt-2 w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>
          ) : (
            <Upload className="h-10 w-10 text-gray-400" />
          )}

          <p className="mt-2 text-sm text-gray-600">
            {isUploading ? (
              `A carregar... ${uploadProgress}%`
            ) : (
              <>
                <span className="font-semibold text-red-600">
                  Clique para carregar
                </span>{" "}
                ou arraste imagens aqui
              </>
            )}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            PNG, JPG até 5MB ({value.length}/{maxImages} imagens)
          </p>
        </label>
      </div>

      {/* Grid de imagens */}
      <AnimatePresence mode="popLayout">
        {value.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {value.map((url, index) => (
              <motion.div
                key={url}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={cn(
                  "relative aspect-square rounded-lg overflow-hidden border group",
                  index === 0 && "ring-2 ring-red-500",
                )}
              >
                <img
                  src={url}
                  alt={`Imagem ${index + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Overlay com ações */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                  {index > 0 && (
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8"
                      onClick={() => moveImage(index, index - 1)}
                    >
                      ←
                    </Button>
                  )}

                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8"
                    onClick={() => removeImage(index)}
                    disabled={disabled}
                  >
                    <X className="h-4 w-4" />
                  </Button>

                  {index < value.length - 1 && (
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8"
                      onClick={() => moveImage(index, index + 1)}
                    >
                      →
                    </Button>
                  )}
                </div>

                {/* Badge de imagem principal */}
                {index === 0 && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    Principal
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mensagem de dica */}
      {value.length > 0 && (
        <p className="text-xs text-gray-500">
          💡 A primeira imagem será a imagem principal. Arraste para reordenar.
        </p>
      )}
    </div>
  );
}
