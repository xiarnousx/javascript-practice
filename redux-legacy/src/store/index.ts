import { createStore } from "redux";
type Movie = {
  title: string;
  liked: boolean;
  inBasket: boolean;
};

type State = {
  movies: Movie[];
  basket: string[];
  likedMovies: string[];
};

type Action =
  | { type: 'ADD_MOVIE'; payload: Movie }
  | { type: 'ADD_TO_BASKET'; payload: string }
  | { type: 'REMOVE_FROM_BASKET'; payload: string }
  | { type: 'LIKE_MOVIE'; payload: string }
  | { type: 'UNLIKE_MOVIE'; payload: string };

const initialState: State = {
  movies: [
    { title: "Inception", liked: false, inBasket: false },
    { title: "The Dark Knight", liked: false, inBasket: false },
    { title: "Interstellar", liked: false, inBasket: false },
  ],
  basket: [],
  likedMovies: [],
};



function reducer(state: State = initialState, action: Action): State {
  switch (action.type) {
    case 'ADD_MOVIE':
      return {
        ...state,
        movies: [...state.movies, action.payload as Movie],
      };
    case "ADD_TO_BASKET":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.title === action.payload ? { ...movie, inBasket: true } : movie
        ),
        basket: [...state.basket, action.payload],
      };
    case "REMOVE_FROM_BASKET":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.title === action.payload ? { ...movie, inBasket: false } : movie
        ),
        basket: state.basket.filter((movie) => movie !== action.payload),
      };
    case "LIKE_MOVIE":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.title === action.payload ? { ...movie, liked: true } : movie
        ),
        likedMovies: [...state.likedMovies, action.payload],
      };
    case "UNLIKE_MOVIE":
      return {
        ...state,
        movies: state.movies.map((movie) =>
          movie.title === action.payload ? { ...movie, liked: false } : movie
        ),
        likedMovies: state.likedMovies.filter(
          (movie) => movie !== action.payload
        ),
      };
    default:
      return state;
  }
}

const store = createStore(reducer);

export default store;