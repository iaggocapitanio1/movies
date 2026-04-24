import { useQuery } from "@tanstack/react-query";

import { fetchMovieDetails, fetchMovies } from "./api";

export const QueryKeys = {
  movies: (query: string) => ["movies", query] as const,
  movieDetails: (id: string) => ["movie", id] as const,
};

export const useMovies = (query: string) =>
  useQuery({
    queryKey: QueryKeys.movies(query),
    queryFn: () => fetchMovies({ query }),
  });

export const useMovieDetails = (movieId: string) =>
  useQuery({
    queryKey: QueryKeys.movieDetails(movieId),
    queryFn: () => fetchMovieDetails(movieId),
    enabled: !!movieId,
  });
