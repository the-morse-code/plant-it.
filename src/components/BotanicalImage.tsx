import React, { useState } from "react";
import { Leaf } from "lucide-react";

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  style?: React.CSSProperties;
}

export function BotanicalImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  style,
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-[#ECE6D8] p-6 text-center text-[#7A6B63]"
      >
        <Leaf className="mb-3 h-7 w-7 stroke-[1] text-[#6B7B65]" />
        <p className="max-w-[180px] font-serif text-sm italic leading-snug">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={style}
      className={className}
    />
  );
}
