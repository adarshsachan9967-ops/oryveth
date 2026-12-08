import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] pt-36 pb-24 bg-[#FAF8F1] flex items-center justify-center px-6">
      <div className="max-w-lg text-center space-y-5">
        <Compass className="h-12 w-12 text-[#23856D] mx-auto" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
          404 — Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#123C32]">
          We Couldn’t Find That Page.
        </h1>
        <p className="text-sm sm:text-base text-[#66756F]">
          The page you are looking for may have moved or is not yet published.
          Explore our initiatives or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/initiatives"
            className="px-6 py-3 rounded-full border border-[#123C32]/25 text-[#123C32] text-sm font-medium"
          >
            Explore Initiatives
          </Link>
        </div>
      </div>
    </div>
  );
}
