import type { ReactNode } from "react";

/** Page-width wrapper: 16px gutters on phones, max ~1120px on desktop. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
