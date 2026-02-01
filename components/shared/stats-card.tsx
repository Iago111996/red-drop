"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  iconClassName?: string;
  onClick?: () => void;
  isActive?: boolean;
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
  iconClassName,
  onClick,
  isActive,
}: StatsCardProps) {
  const Component = onClick ? motion.button : motion.div;

  return (
    <Component
      className={cn(
        "bg-white rounded-xl p-6 shadow-sm border text-left w-full",
        onClick && "cursor-pointer hover:shadow-md transition-shadow",
        isActive && "ring-2 ring-red-500 border-red-200",
        className,
      )}
      onClick={onClick}
      whileHover={onClick ? { scale: 1.02 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
          {trend && (
            <p
              className={cn(
                "mt-2 text-sm font-medium flex items-center gap-1",
                trend.isPositive ? "text-green-600" : "text-red-600",
              )}
            >
              <span>{trend.isPositive ? "↑" : "↓"}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-gray-500 font-normal">vs mês anterior</span>
            </p>
          )}
        </div>
        <div
          className={cn(
            "p-3 rounded-lg",
            iconClassName || "bg-red-50 text-red-600",
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Component>
  );
}
