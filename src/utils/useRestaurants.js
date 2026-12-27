import { useEffect, useState } from "react";
import { fetchRestaurants } from "./api";

/** { data: {source, restaurants, savedAt}, error, loading, retry } */
const useRestaurants = () => {
  const [state, setState] = useState({ data: null, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchRestaurants()
      .then((data) => active && setState({ data, error: "" }))
      .catch((err) => active && setState({ data: null, error: err.message }));
    return () => { active = false; };
  }, [attempt]);

  return {
    ...state,
    loading: !state.data && !state.error,
    retry: () => { setState({ data: null, error: "" }); setAttempt((n) => n + 1); },
  };
};

export default useRestaurants;
