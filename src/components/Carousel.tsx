import { useMedia } from "@/hooks/useMedia";
import { useEffect, useState } from "react";
import { PageLoader } from "./PageLoader";
import { CarouselTitle } from "./CarouselTitle";

export const Carousel = () => {
  const { fetchMedia, media, loading } = useMedia();

  const [selected, setSelected] = useState(0);
  const [transitioning, setTransitioning] = useState(true);
  const movies = media["popularMovies"] ?? [];
  const slides = [...movies, movies[0]].filter(Boolean);

  useEffect(() => {
    const loadMedia = async () => {
      await fetchMedia("/movie/popular", "popularMovies", 5);
    };

    loadMedia();
  }, [fetchMedia]);

  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setSelected((prev) => prev + 1);
    }, 30000);

    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    if (selected !== slides.length - 1) return;

    const timeout = setTimeout(() => {
      setTransitioning(false);
      setSelected(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitioning(true);
        });
      });
    }, 2000);

    return () => clearTimeout(timeout);
  }, [selected, slides.length]);

  if (loading) return <PageLoader />;

  return (
    <>
      <div className="relative overflow-hidden w-full h-[75vh]">
        <div
          className="flex h-full"
          style={{
            transform: `translateX(-${selected * 100}%)`,
            transition: transitioning ? "transform 2000ms ease-in-out" : "none",
          }}
        >
          {slides.map((movie) => (
            <div key={movie.id} className="relative min-w-full h-full">
              <img
                src={`${import.meta.env.VITE_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
                alt={`Poster: ${movie.title}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60" />
              <CarouselTitle movie={movie} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-2 z-20">
          {movies.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-2 h-2 rounded-full ${i === selected ? "bg-white" : "bg-gray-500"}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};
