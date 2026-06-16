import { promises as fs } from "fs";
import path from "path";

export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  director: string;
  genre: string[];
  cast: string[];
  plot: string;
  runtime: number;
  poster: string;
}

export async function getAllMovies(): Promise<Movie[]> {
  const filePath = path.join(process.cwd(), "data", "movies.json");
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data) as Movie[];
}

export async function getMovieById(id: number): Promise<Movie | undefined> {
  const movies = await getAllMovies();
  return movies.find((m) => m.id === id);
}

export async function searchMovies(query: string): Promise<Movie[]> {
  const movies = await getAllMovies();
  const q = query.toLowerCase();
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
