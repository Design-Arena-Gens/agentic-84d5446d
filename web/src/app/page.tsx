import { HeroBanner } from "@/components/hero/hero-banner";
import { MovieRow } from "@/components/movie/movie-row";
import { MovieDetail } from "@/components/movie/movie-detail";
import { BoxOfficeTicker } from "@/components/sections/box-office-ticker";
import { fetchBoxOfficeWeekend, fetchCollection, fetchMovieDetails } from "@/lib/tmdb";
import { sampleMovies } from "@/lib/mock-data";

export default async function Home() {
  const [boxOffice, nowPlaying, trending, topRated, upcoming] = await Promise.all([
    fetchBoxOfficeWeekend(),
    fetchCollection("now_playing"),
    fetchCollection("popular"),
    fetchCollection("top_rated"),
    fetchCollection("upcoming"),
  ]);

  const feature = boxOffice[0] ?? nowPlaying[0] ?? sampleMovies[0];

  const details = (
    await Promise.all(
      boxOffice
        .slice(0, 3)
        .map(async (movie) => (await fetchMovieDetails(movie.tmdbId)) ?? movie),
    )
  ).filter(Boolean) as typeof boxOffice;

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-16 px-4 pb-24 pt-40 sm:px-8">
      <HeroBanner feature={feature} />
      <BoxOfficeTicker movies={boxOffice} />
      <div className="space-y-16">
        <MovieRow
          id="box-office"
          title="This weekend at the global box office"
          description="Powered by The Movie Database open API with real-time theatrical grosses and premium VOD releases."
          movies={boxOffice}
          accent="red"
        />
        <MovieRow
          id="now-playing"
          title="Now streaming in Ultra HD"
          description="Fresh theatrical arrivals newly mastered for Dolby Vision and NovaFlix adaptive streaming stack."
          movies={nowPlaying}
          accent="blue"
        />
        <MovieRow
          id="new-popular"
          title="Trending worldwide today"
          description="Curated from social buzz, NovaFlix watch minutes, and TMDB popularity scoring."
          movies={trending}
          accent="purple"
        />
        <MovieRow
          id="top-rated"
          title="Critics & audience certified"
          description="Highest-rated features remastered from the NovaFlix vault in pristine 4K HDR."
          movies={topRated}
          accent="green"
        />
        <MovieRow
          id="originals"
          title="NovaFlix originals & exclusives"
          description="Premium cinematic experiences available only on NovaFlix with immersive extras."
          movies={upcoming}
          accent="red"
        />
      </div>
      <div className="space-y-10">
        <h2 className="text-3xl font-bold text-white">Detail lab & quality matrix</h2>
        <p className="max-w-3xl text-sm text-white/60">
          Drill into the adaptive bitrate ladder that powers NovaFlix playback. Every title
          supports multiple resolutions, spatial audio, and download endpoints tuned for devices.
        </p>
        <div className="grid gap-8">
          {details.map((movie) => (
            <MovieDetail key={movie.tmdbId} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
