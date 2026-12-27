import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import usePageTitle from "./utils/usePageTitle";

function Error() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  usePageTitle(notFound ? "Page not found" : "Something went wrong");
  if (!notFound) console.error(error);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-3 px-4 text-center bg-yellow-50">
      <p className="text-6xl font-extrabold text-orange-500">{notFound ? "404" : "Oops!"}</p>
      <h1 className="text-2xl font-bold text-gray-800">{notFound ? "This page isn't on the menu" : "Something went wrong"}</h1>
      <p className="text-gray-600">{notFound ? "The link may be old or mistyped." : "Please try again in a moment."}</p>
      <Link className="btn-primary mt-4" to="/">Back to restaurants</Link>
    </main>
  );
}

export default Error;
