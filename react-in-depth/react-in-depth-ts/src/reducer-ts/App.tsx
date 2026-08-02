import { Playlist } from "./playlist";

const songs = [
  {id: 1, title: "UnForgiven", artist: "Metalica" },
  {id: 2, title: "Hardest Button to Button", artist: "Whitestripes"},
  {id: 3, title: "The Man Who Sold The World", artist: "Nirvana"}, 
]

export default function App() {
    return (
        <>
            <Playlist songs={songs} />
        </>
    )
}