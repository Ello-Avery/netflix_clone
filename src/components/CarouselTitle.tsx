import type { MediaItem } from "@/types/media";
import { Button } from "@/ui/button";
import { Play, Info } from "lucide-react";

type CarouselTitleProps = {
  movie: MediaItem;
};

export const CarouselTitle = ({ movie }: CarouselTitleProps) => {
  const { title } = movie;

  return (
    <>
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-16 left-8 w-1/3 pb-32">
        <h1 className="text-white text-6xl font-display font-bold">{title}</h1>
        <div className="flex gap-4 mt-4">
          <Button variant="white">
            <Play className="fill-black" />
            Play
          </Button>
          <Button variant="secondary">
            <Info />
            More Info
          </Button>
        </div>
      </div>
    </>
  );
};
