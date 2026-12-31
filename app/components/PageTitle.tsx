import type { ReactNode } from "react";

interface PageTitleProps {
  children: ReactNode;
  className?: string;
}

export default function PageTitle({
  children,
  className = "mb-10",
}: PageTitleProps) {
  return (
    <h1 className={`${className} text-2xl font-semibold tracking-tight sm:text-3xl`}>
      {children}
    </h1>
  );
}
