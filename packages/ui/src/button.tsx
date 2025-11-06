"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";
import "../styles/global.css";
import { cn } from "../lib/utils"; // helper for class merging

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  appName?: string;
  variant?: "contained" | "outlined" | "text";
  disabled?: boolean;
}

export const Button = ({
  children,
  className = "",
  variant = "contained",
  disabled = false,
  ...props
}: ButtonProps) => {
  const baseClasses =
    "px-4 py-2 rounded font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    contained:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md hover:shadow-lg",
    outlined:
      "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500",
    text: "text-blue-600 hover:bg-blue-50 focus:ring-blue-500",
  };

  return (
    <button
      disabled={disabled}
      className={cn(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
