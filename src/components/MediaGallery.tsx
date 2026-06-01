import { useMedia } from "@/hooks/useMedia";
import { useRef, useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryProps } from "@/types/media";

export const MediaGallery = ({ id, name, apiUrl, length }: GalleryProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { fetchMedia, media } = useMedia();
  const movies = media[name] ?? [];

  useEffect(() => {
    const loadMedia = async () => {
      await fetchMedia(apiUrl, name, length);
    };

    loadMedia();
  }, [fetchMedia, apiUrl, name, length]);

  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
  };

  const handleScrollRight = () => {
    if (!scrollRef.current) return;
    const scrollWidth = scrollRef.current.children[1].clientWidth * 4;
    scrollRef.current.scrollBy(scrollWidth, 0);
    setTimeout(updateScrollState, 50);
  };

  const handleScrollLeft = () => {
    if (!scrollRef.current) return;
    const scrollWidth = scrollRef.current.children[1].clientWidth * 4;
    scrollRef.current.scrollBy(-scrollWidth, 0);
    setTimeout(updateScrollState, 50);
  };

  return (
    <div className="relative flex flex-col gap-6 mb-8 w-full">
      <h3 className="text-2xl font-semibold">{name}</h3>

      <div className="relative overflow-y-visible group/row">
        {canScrollLeft && (
          <div
            onClick={handleScrollLeft}
            className="flex flex-col justify-center items-center w-16 h-40 absolute left-0 z-10 opacity-0 group-hover/row:opacity-100 transition-opacity backdrop-blur-sm bg-white/10"
          >
            <ChevronLeft className="h-8 w-8 text-white" />
          </div>
        )}

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="group/row flex flex-nowrap gap-4 overflow-x-auto h-40 w-full"
        >
          {movies.map((media) => {
            return <MovieCard key={`${id}-${media.id}`} movie={media} />;
          })}
        </div>

        {canScrollRight && (
          <div
            onClick={handleScrollRight}
            className="flex justify-center items-center w-16 h-40 absolute right-0 top-0 z-10 opacity-0 group-hover/row:opacity-100 transition-opacity backdrop-blur-sm bg-white/10"
          >
            <ChevronRight className="h-8 w-8 text-white" />
          </div>
        )}
      </div>
    </div>
  );
};
