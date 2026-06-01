import { fetchData } from "@/api/tmdb";
import type React from "react";
import { useState } from "react";
import type { MediaItem } from "@/types/media";
import { MediaContext } from "./MediaContext";
import { useCallback } from "react";

export const MediaProvider = ({ children }: { children: React.ReactNode }) => {
  const [media, setMedia] = useState<Record<string, MediaItem[]>>({});
  const [loading, setLoading] = useState(false);

  const fetchMedia = useCallback(
    async (endpoint: string, category: string, limit?: number) => {
      setLoading(true);
      const data = await fetchData<{ results: MediaItem[] }>(endpoint);
      const results = limit ? data.results.slice(0, limit) : data.results;
      setMedia((prev) => ({ ...prev, [category]: results }));
      setLoading(false);
    },
    [],
  );
  return (
    <MediaContext.Provider value={{ media, fetchMedia, loading }}>
      {children}
    </MediaContext.Provider>
  );
};
