import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative z-10 px-6 bg-[#000000]">
      <div className="text-center space-y-6 max-w-md mx-auto">
        <h1 className="text-7xl md:text-8xl font-display font-semibold tracking-tight text-[#F5F5F7]">
          404
        </h1>
        <h2 className="text-2xl font-display font-semibold text-[#F5F5F7]">
          Page Not Found
        </h2>
        <p className="text-sm text-[#A1A1A6]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link href="/" className="btn-primary px-8 py-3 text-sm">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
