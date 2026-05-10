export const apiMiddleware = (store) => (next) => (action) => {
  const BASE_URL = "https://fakestoreapi.com";
  if (action.type === "api/makeCall") {
    const { url, onStart, onSuccess, onError } = action.payload;
    const dispatch = store.dispatch;
    dispatch({
      type: onStart,
    });
    fetch(`${BASE_URL}/${url}`)
      .then((res) => res.json())
      .then((data) => {
        dispatch({
          type: onSuccess,
          payload: data,
        });
      })
      .catch(() => {
        dispatch({
          type: onError,
        });
      });
  } else {
    next(action);
  }
};

export const fetchData = (payload) => ({ type: "api/makeCall", payload });

// The middleware function is a higher-order function that takes the store as an argument and returns another function that takes the next middleware in the chain as an argument. and then this function returns another function that takes the action as an argument.

// next is a function that is used to pass the action to the next middleware in the chain. if there are no more middleware, it will pass the action to the reducer. that is if it is last reducer then next is equivalent to the dispatch function of store
