import type { GalleryProps } from "@/types/media";
export const homeGalleries: GalleryProps[] = [
  {
    id: "topRated",
    name: "Top Rated Movies",
    apiUrl: "/movie/top_rated",
    length: 15,
  },
  {
    id: "popularSeries",
    name: "Popular Series",
    apiUrl: "/tv/top_rated",
    length: 15,
  },
  {
    id: "hollywoodMovies",
    name: "Hollywood Movies",
    apiUrl: "/discover/movie?with_origin_country=US&sort_by=popularity.desc",
    length: 15,
  },
  {
    id: "actionAdventure",
    name: "Action & Adventure",
    apiUrl: "/discover/movie?with_genres=28,12",
    length: 15,
  },
  {
    id: "thirtyMinuteLaughs",
    name: "30-Minute Laughs",
    apiUrl: "/discover/tv?with_genres=35&with_runtime.lte=30",
    length: 15,
  },
  {
    id: "comedyMovies",
    name: "Comedy Movies",
    apiUrl: "/discover/movie?with_genres=35",
    length: 15,
  },
  {
    id: "sciFiMovies",
    name: "Sci-Fi Worlds",
    apiUrl: "/discover/movie?with_genres=878",
    length: 15,
  },
  {
    id: "crimeThrillers",
    name: "Crime & Thrillers",
    apiUrl: "/discover/movie?with_genres=80,53",
    length: 15,
  },
  {
    id: "horrorMovies",
    name: "Horror Movies",
    apiUrl: "/discover/movie?with_genres=27",
    length: 15,
  },
  {
    id: "romcoms",
    name: "Rom-Coms",
    apiUrl: "/discover/movie?with_genres=35,10749",
    length: 15,
  },
  {
    id: "docuSeries",
    name: "Documentary Series",
    apiUrl: "/discover/tv?with_genres=99",
    length: 15,
  },
  {
    id: "animatedFamilyMovies",
    name: "Animated & Family",
    apiUrl: "/discover/movie?with_genres=16,10751",
    length: 15,
  },
];
