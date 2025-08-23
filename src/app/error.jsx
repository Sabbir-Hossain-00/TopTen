"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Error({ error, reset }) {
    const router = useRouter()
  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <h1 className="text-3xl font-bold text-amber-500 mb-4">Something went wrong!</h1>
      <p className="mb-6 text-gray-600">{error.message}</p>
      <button
        onClick={() => router.push("/")}
        className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600"
      >
        Go Back to Home
      </button>
    </div>
  );
}
