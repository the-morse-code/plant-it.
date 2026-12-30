import React from "react";

interface EditorialLinkProps {
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children: React.ReactNode;
  className?: string;
}

export function EditorialLink({
  href,
  onClick,
  children,
  className = "",
}: EditorialLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-flex shrink-0 items-center whitespace-nowrap py-1 transition-colors duration-200 hover:text-[#2C221E] ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#3B2F2F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </a>
  );
}
