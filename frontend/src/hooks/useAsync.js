import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async service call and exposes { data, loading, error, reload }.
 *
 * Every list and detail page uses this so that loading, empty and error
 * states behave identically across the portal.
 *
 * `deps` works like a useEffect dependency list: change one and the call
 * re-runs. Results from a superseded call are discarded, which prevents an
 * earlier slow response from overwriting a later one.
 */
export default function useAsync(asyncFunction, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  // Identifies the most recent call, so stale responses can be ignored.
  const callId = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = useCallback(() => {
    const id = callId.current + 1;
    callId.current = id;

    setState((previous) => ({ ...previous, loading: true, error: null }));

    return Promise.resolve()
      .then(asyncFunction)
      .then((data) => {
        if (!mounted.current || callId.current !== id) return;
        setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!mounted.current || callId.current !== id) return;
        setState({ data: null, loading: false, error });
      });
    // asyncFunction is intentionally not a dependency: callers pass an
    // inline arrow, which would be a new reference on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { ...state, reload: run };
}
