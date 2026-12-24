"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

// Loads data and gives back loading and error state
export function useFetch(path) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false; // ignore an old answer if the path changed
    setState((s) => ({ ...s, loading: true, error: "" }));
    api(path)
      .then((data) => !cancelled && setState({ data, error: "", loading: false }))
      .catch((e) => !cancelled && setState({ data: null, error: e.message, loading: false }));
    return () => {
      cancelled = true;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
