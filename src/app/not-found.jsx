import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-6">The page you’re looking for doesn’t exist.</p>
      <Link
        href="/"
        className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600"
      >
        Go Back Home
      </Link>
    </div>
  );
}
