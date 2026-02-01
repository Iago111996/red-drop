import { v2 as cloudinary } from "cloudinary";

// Configurar Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

/**
 * Upload de imagem para o Cloudinary
 */
export async function uploadImage(
  file: string | Buffer,
  options?: {
    folder?: string;
    publicId?: string;
    transformation?: object;
  },
): Promise<UploadResult> {
  try {
    const uploadOptions = {
      folder: options?.folder || "gota-vermelha",
      public_id: options?.publicId,
      transformation: options?.transformation || {
        quality: "auto",
        fetch_format: "auto",
      },
      resource_type: "image" as const,
    };

    // Se for Buffer, converter para base64 data URI
    const fileToUpload: string =
      file instanceof Buffer
        ? `data:image/jpeg;base64,${file.toString("base64")}`
        : (file as string);

    const result = await cloudinary.uploader.upload(
      fileToUpload,
      uploadOptions,
    );

    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
    };
  } catch (error) {
    console.error("Erro ao fazer upload para Cloudinary:", error);
    throw error;
  }
}

/**
 * Upload de múltiplas imagens
 */
export async function uploadImages(
  files: (string | Buffer)[],
  folder?: string,
): Promise<UploadResult[]> {
  const results = await Promise.all(
    files.map((file) => uploadImage(file, { folder })),
  );
  return results;
}

/**
 * Eliminar imagem do Cloudinary
 */
export async function deleteImage(publicId: string): Promise<boolean> {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === "ok";
  } catch (error) {
    console.error("Erro ao eliminar imagem do Cloudinary:", error);
    throw error;
  }
}

/**
 * Gerar URL otimizada para imagem
 */
export function getOptimizedImageUrl(
  publicId: string,
  options?: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string | number;
  },
): string {
  return cloudinary.url(publicId, {
    secure: true,
    transformation: [
      {
        width: options?.width,
        height: options?.height,
        crop: options?.crop || "fill",
        quality: options?.quality || "auto",
        fetch_format: "auto",
      },
    ],
  });
}

export default cloudinary;
