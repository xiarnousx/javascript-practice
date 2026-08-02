import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Movie{
  title: string;
  liked: boolean;
  inBasket: boolean;
};

interface State{
  movies: Movie[];
  basket: string[];
  likedMovies: string[];
};

const initialState: State = {
  movies: [
    { title: "Inception", liked: false, inBasket: false },
    { title: "The Dark Knight", liked: false, inBasket: false },
    { title: "Interstellar", liked: false, inBasket: false },
  ],
  basket: [],
  likedMovies: [],
};



const movieSLice =  createSlice({
  name: 'movies',
  initialState,
  reducers: {
    addMovie: (state, action: PayloadAction<Movie>) => {
      state.movies.push(action.payload);
    },
    addToBasket: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find((movie) => movie.title === action.payload);
      if (movie) {
        movie.inBasket = true;
        state.basket.push(action.payload);
      }
    },
    removeFromBasket: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find((movie) => movie.title === action.payload);
      if (movie) {
        movie.inBasket = false;
        state.basket = state.basket.filter((title) => title !== action.payload);
      }
    },
    likeMovie: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find((movie) => movie.title === action.payload);
      if (movie) {
        movie.liked = true;
        state.likedMovies.push(action.payload);
      }
    },
    unlikeMovie: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find((movie) => movie.title === action.payload);
      if (movie) {
        movie.liked = false;
        state.likedMovies = state.likedMovies.filter((title) => title !== action.payload);
      }
    },
  },
});

const store = configureStore({ reducer: movieSLice.reducer });

export const { addMovie, addToBasket, removeFromBasket, likeMovie, unlikeMovie } = movieSLice.actions;
export default store;