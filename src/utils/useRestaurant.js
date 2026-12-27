import { useEffect, useState } from "react";
import { fetchMenu } from "./api";

/** One restaurant's menu: { data: {source, restaurant, sections}, error, notFound, loading, retry } */
const useRestaurant = (id) => {
  const [state, setState] = useState({ data: null, error: "", notFound: false, id: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchMenu(id)
      .then((data) => active && setState({ data, error: "", notFound: false, id }))
      .catch((err) => active && setState({ data: null, error: err.message, notFound: err.status === 404 || err.status === 400, id }));
    return () => { active = false; };
  }, [id, attempt]);

  const current = state.id === id;
  return {
    data: current ? state.data : null,
    error: current ? state.error : "",
    notFound: current && state.notFound,
    loading: !current || (!state.data && !state.error),
    retry: () => setAttempt((n) => n + 1),
  };
};

export default useRestaurant;
