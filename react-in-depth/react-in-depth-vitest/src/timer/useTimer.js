import { useMemo, useEffect, useReducer } from "react";

const reducers = {
  play: (state) => ({ ...state, isRunning: true }),
  pause: (state) => ({ ...state, isRunning: false }),
  restart: (state) => ({
    ...state,
    remaining: state.initialRemaining,
    isCompleted: false,
  }),
  tick: (state) => {
    const remaining = state.remaining - 1;
    if (remaining > 0) {
      return {
        ...state,
        remaining,
      };
    }
    return {
      ...state,
      remaining: 0,
      isRunning: false,
      isCompleted: true,
    };
  },
};

function reducer(state, action) {
    const handler = reducers[action.type];
    return handler ? handler(state, action) : state;
}

export function useTimer(initialRemaining) {
  const initialState = useMemo(
    () => ({
      initialRemaining,
      remaining: initialRemaining,
      isRunning: false,
      isCompleted: false,
    }),
    [initialRemaining]
  );
  const [state, dispatch] = useReducer(reducer, initialState);

     // below convert reducer's dispatch into actions
    // we enumarate from reducers keys map over each key 
    // create a dispatch function with key and payload
    // memoize the object
  const actions = useMemo(() => Object.fromEntries(
        Object.keys(reducers).map((type) => [type, (payload) => dispatch({ type, payload })])
    ), [dispatch]);

  useEffect(() => {
    if (!state.isRunning) {
      return;
    }

    const interval = setInterval(() => actions.tick(), 1000);
    return () => clearInterval(interval);
  }, [state.isRunning, actions]);

  return { state, actions };
}