import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <Link to="/" className="btn btn-solid mt-6">Back to home</Link>
    </div>
  );
}
