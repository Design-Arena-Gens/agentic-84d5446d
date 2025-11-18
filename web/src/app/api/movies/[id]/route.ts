import { NextResponse } from "next/server";
import { fetchMovieDetails } from "@/lib/tmdb";

export async function GET(
  _request: Request,
  context: {
    params: Promise<{ id: string }>;
  },
) {
  const { id } = await context.params;
  const movieId = Number(id);
  if (Number.isNaN(movieId)) {
    return NextResponse.json(
      { error: "Invalid movie id" },
      {
        status: 400,
      },
    );
  }

  const movie = await fetchMovieDetails(movieId);

  if (!movie) {
    return NextResponse.json(
      { error: "Movie not found" },
      {
        status: 404,
      },
    );
  }

  return NextResponse.json(movie);
}
