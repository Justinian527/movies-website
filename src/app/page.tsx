import Link from "next/link";
import { searchMovies } from "@/lib/movies";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const movies = await searchMovies(q);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight">经典电影</h1>
        <p className="text-zinc-400">发现影史佳作，重温银幕经典</p>
      </div>

      <form className="mb-10 flex justify-center" action="/" method="GET">
        <div className="relative w-full max-w-lg">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            name="q"
            defaultValue={q}
            placeholder="搜索片名、导演、类型..."
            className="w-full rounded-xl border border-white/10 bg-white/5 px-11 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-indigo-500/50 focus:bg-white/10"
          />
        </div>
      </form>

      {q && (
        <p className="mb-8 text-center text-sm text-zinc-500">
          搜索 &ldquo;{q}&rdquo; 找到 {movies.length} 部电影
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            href={`/movie/${movie.id}`}
            className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.03] transition-all hover:border-white/10 hover:bg-white/[0.06]"
          >
            <div className="aspect-[2/3] overflow-hidden bg-zinc-800/50">
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-zinc-600">
                  <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                {movie.title}
              </h3>
              <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
                <span>{movie.year}</span>
                <span className="flex items-center gap-1">
                  <svg className="h-3.5 w-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {movie.rating}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {movies.length === 0 && (
        <div className="py-20 text-center text-zinc-500">
          没有找到匹配的电影
        </div>
      )}
    </div>
  );
}
