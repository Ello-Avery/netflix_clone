import type { MediaItem } from "@/types/media";
import { Button } from "@/ui/button";
import { Play, Info } from "lucide-react";
import { useRef, useEffect, useState } from "react";

type MediaProps = {
  movie: MediaItem;
};

export const MovieCard = ({ movie }: MediaProps) => {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });

  useEffect(() => {
    const handleScroll = () => setHovered(false);
    window.addEventListener("scroll", handleScroll, true);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, []);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ top: rect.top, left: rect.left, width: rect.width });
    setHovered(true);
  };

  return (
    <div
      ref={cardRef}
      className="relative shrink-0 w-80 h-40"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative min-w-full h-full border border-gray-500 rounded-2xl">
        <img
          src={`${import.meta.env.VITE_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
          alt={`Poster: ${!movie.title ? movie.name : movie.title}`}
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent rounded-2xl" />
        <div className="absolute bottom-2 left-2">
          <p className="font-semibold">
            {!movie.title ? movie.name : movie.title}
          </p>
        </div>
      </div>

      {hovered && (
        <div
          className="fixed z-50 shadow-2xl rounded-2xl overflow-hidden bg-zinc-900 transition-all duration-300 border border-gray-500"
          style={{
            top: coords.top - 20,
            left: coords.left - 20,
            width: coords.width + 120,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={`${import.meta.env.VITE_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
            alt={`Backdrop: ${!movie.title ? movie.name : movie.title}`}
            className="w-full aspect-video object-cover"
          />
          <div className="p-3 flex flex-col gap-2">
            <p className="text-white font-semibold text-lg">
              {!movie.title ? movie.name : movie.title}
            </p>
            <div className="flex gap-2">
              <Button variant="white">
                <Play className="fill-black h-5 w-5" />
                Play
              </Button>
              <Button variant="secondary">
                <Info className="h-5 w-5" />
                More Info
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
