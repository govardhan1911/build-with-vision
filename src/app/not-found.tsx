import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#030712] px-4 py-24 text-center">
      <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
        404 Error
      </span>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
        Page Not <span className="text-gradient">Found</span>
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-400">
        The page you are looking for doesn’t exist or may have been moved.
        Let’s get you back to Build With Vision.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:from-blue-500 hover:to-purple-500"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
