import { cn } from "@/lib/utils";
import React from "react";

interface ContainerProps {
  className?: string;
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  className,
  children,
}) => {
  return (
    <div className={cn("mx-auto  w-full max-w-7xl px-4", className)}>
      {children}
    </div>
  );
};
