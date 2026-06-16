import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieById } from "@/lib/movies";

export default async function MovieDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await getMovieById(Number(id));

  if (!movie) {
    notFound();
  }

  const hours = Math.floor(movie.runtime / 60);
  const mins = movie.runtime % 60;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        返回列表
      </Link>

      <div className="grid gap-10 md:grid-cols-[300px_1fr]">
        <div className="overflow-hidden rounded-xl bg-zinc-800/50">
          {movie.poster ? (
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-zinc-600">
              <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
              </svg>
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">{movie.title}</h1>

          <div className="mt-4 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-3 py-1 text-sm text-amber-400">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {movie.rating}
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-400">
              {movie.year}
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-400">
              {hours}h {mins}m
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {movie.genre.map((g) => (
              <span
                key={g}
                className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-0.5 text-xs text-zinc-300"
              >
                {g}
              </span>
            ))}
          </div>

          <p className="mt-6 leading-relaxed text-zinc-400">{movie.plot}</p>

          <div className="mt-8 space-y-3 border-t border-white/5 pt-6">
            <div className="flex gap-3 text-sm">
              <span className="w-20 text-zinc-500">导演</span>
              <span className="text-zinc-300">{movie.director}</span>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="w-20 text-zinc-500">主演</span>
              <span className="text-zinc-300">{movie.cast.join(", ")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
