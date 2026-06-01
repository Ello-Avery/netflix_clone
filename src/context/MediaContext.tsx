// src/context/MediaContext.ts
import { createContext } from "react";
import type { MediaContextType } from "@/types/media";

export const MediaContext = createContext<MediaContextType | null>(null);
