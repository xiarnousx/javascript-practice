'use client';
import styles from "./page.module.css";
import { Card, CardContent, CardActions, Button, Typography } from "@mui/material";
import { Favorite, FavoriteBorder, AddShoppingCart, RemoveShoppingCart } from "@mui/icons-material";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

type Movie = {
  title: string;
  liked: boolean;
  inBasket: boolean;
};

export default function Home() {
  const [movie, setMovie] = useState("");
  const dispatch = useDispatch();
  const movies = useSelector((state:{movies: Movie[] }) => state.movies);
  const basket = useSelector((state: {basket: string[]}) => state.basket);
  const likedMovies = useSelector((state: {likedMovies: string[]}) => state.likedMovies);


  const handleAddMovie = () => {
    dispatch({ type: "ADD_MOVIE", payload: { title: movie.trim(), liked: false, inBasket: false } });
    setMovie("");
  };

  const handleRemoveFromBasket = (movie:string) => {
    dispatch({ type: "REMOVE_FROM_BASKET", payload: movie });
  };

  const handleUnlikeMovie = (movie: string) => {
    dispatch({ type: "UNLIKE_MOVIE", payload: movie });
  };

  const handleLikeMovie = (movie: string) => {
    dispatch({ type: "LIKE_MOVIE", payload: movie });
  };
  
  const handleAddToBasket = (movie: string) => {
    dispatch({ type: "ADD_TO_BASKET", payload: movie });
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div>
          <h1>My Movie List</h1>
          <input
            type="text"
            placeholder="Add movie..."
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
          /> <button onClick={handleAddMovie}>Add</button>
          <br />
          <ul className={styles.movieList}>
            {movies.map((movie, index) => (
              <Card key={index} className={styles.movieCard}>
                <CardContent>
                  <Typography variant="h5">{movie.title}</Typography>
                </CardContent>
                <CardActions>
                  {!movie.inBasket && <Button onClick={() => handleAddToBasket(movie.title)} startIcon={<AddShoppingCart />}>Add to Basket</Button>}
                  {movie.inBasket && <Button onClick={() => handleRemoveFromBasket(movie.title)} startIcon={<RemoveShoppingCart />}>Remove from Basket</Button>}
                  {!movie.liked && <Button onClick={() => handleLikeMovie(movie.title)} startIcon={<FavoriteBorder />}>Like</Button>}
                  {movie.liked && <Button onClick={() => handleUnlikeMovie(movie.title)} startIcon={<Favorite />}>Unlike</Button>}
                </CardActions>
              </Card>
            ))}
          </ul>
          <div>
            <h2>Basket</h2>
            <p>Total in basket: {movies.filter(movie => movie.inBasket).length}</p>
            <ul>
              {basket.map((movie, index) => (
                <li key={index}>{movie}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Liked Movies</h2>
            <p>Total liked movies: {movies.filter(movie => movie.liked).length}</p>
            <ul>
              {likedMovies.map((movie, index) => (
                <li key={index}>{movie}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
