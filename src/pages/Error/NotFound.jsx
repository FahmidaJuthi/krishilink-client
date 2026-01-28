import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h2 className="text-5xl font-bold text-red-500">404</h2>
      <p className="mt-2 text-gray-600">Page not found</p>
      <Link
        to="/"
        className="mt-5 px-4 py-2 rounded bg-green-600 text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
