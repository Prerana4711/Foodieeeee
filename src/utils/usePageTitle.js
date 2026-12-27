import { useEffect } from "react";

/** Sets the browser tab title for the current page. */
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · Foodiee` : "Foodiee · Order food from restaurants near you";
  }, [title]);
};

export default usePageTitle;
