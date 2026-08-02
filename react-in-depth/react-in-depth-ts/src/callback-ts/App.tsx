import { Playlist } from "./playlist";

const songs = [
  {id: 1, title: "UnForgiven", artist: "Metalica" },
  {id: 2, title: "Hardest Button to Button", artist: "Whitestripes"},
  {id: 3, title: "The Man Who Sold The World", artist: "Nirvana"}, 
  {id: 4, title: "We Need No Education", artist: "Pinkfloyd"},
]

export default function App() {
    return (
        <>
            <h1>My Top Songs</h1>
            <Playlist songs={songs} />
        </>
    )
}