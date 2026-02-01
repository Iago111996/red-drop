"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { FileText, Package, Search, ShoppingCart, Users } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className,
      )}
    >
      {icon && (
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-gray-500 max-w-sm">{description}</p>
      )}
      {action && (
        <Button
          className="mt-6 bg-red-600 hover:bg-red-700"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </motion.div>
  );
}

export function EmptyProducts({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<Package className="h-8 w-8 text-gray-400" />}
      title="Nenhum produto encontrado"
      description="Não encontrámos produtos com os filtros selecionados. Tente ajustar a sua pesquisa."
      action={
        onAction ? { label: "Limpar filtros", onClick: onAction } : undefined
      }
    />
  );
}

export function EmptyCart({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<ShoppingCart className="h-8 w-8 text-gray-400" />}
      title="O seu carrinho está vazio"
      description="Explore a nossa seleção de morangos frescos e adicione os seus favoritos ao carrinho."
      action={
        onAction ? { label: "Ver Produtos", onClick: onAction } : undefined
      }
    />
  );
}

export function EmptyOrders({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<FileText className="h-8 w-8 text-gray-400" />}
      title="Ainda não tem pedidos"
      description="Quando fizer a sua primeira compra, os seus pedidos aparecerão aqui."
      action={
        onAction
          ? { label: "Fazer Primeira Compra", onClick: onAction }
          : undefined
      }
    />
  );
}

export function EmptyCustomers() {
  return (
    <EmptyState
      icon={<Users className="h-8 w-8 text-gray-400" />}
      title="Nenhum cliente encontrado"
      description="Não existem clientes registados que correspondam à sua pesquisa."
    />
  );
}

export function EmptySearchResults({
  query,
  onReset,
}: {
  query: string;
  onReset?: () => void;
}) {
  return (
    <EmptyState
      icon={<Search className="h-8 w-8 text-gray-400" />}
      title={`Nenhum resultado para "${query}"`}
      description="Tente usar palavras-chave diferentes ou verifique se não há erros de digitação."
      action={
        onReset ? { label: "Limpar pesquisa", onClick: onReset } : undefined
      }
    />
  );
}
