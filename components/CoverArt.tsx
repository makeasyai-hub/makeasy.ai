import React from "react";
import Image from "next/image";
import { Article } from "@/lib/content";

const fallbackImages = [
  "https://images.unsplash.com/photo-1757466762489-52fea38071ad?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1591381287254-b3349c60bf9b?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1771054243991-e7b2d194ac96?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1759752393975-7ca7b302fcc6?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1734597949889-f8e2ec87c8ea?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1758762641372-e3b52bf061d4?w=800&q=80&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1787839227786-17f3149942a5?w=800&q=80&fit=crop&auto=format",
];

function resolveImage(article: Article, index: number): string {
  if (article.image) return article.image;
  let hash = 0;
  for (let i = 0; i < article.slug.length; i++) {
    hash = (hash * 31 + article.slug.charCodeAt(i)) >>> 0;
  }
  return fallbackImages[(hash + index) % fallbackImages.length];
}

export function CoverArt({
  article,
  index,
  tall = false,
}: {
  article: Article;
  index: number;
  tall?: boolean;
}) {
  const imageSrc = resolveImage(article, index);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#181818] ${
        tall ? "h-[260px] sm:h-[340px] rounded-2xl" : "aspect-[16/9]"
      }`}
    >
      <Image
        src={imageSrc}
        alt={article.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
      />
      <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 rounded bg-[#111111]/85 text-[#f2f2f2] border border-white/15">
        {article.category}
      </span>
    </div>
  );
}
