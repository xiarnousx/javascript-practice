
import {useCallback, type MouseEvent} from "react";
import { useReorderable } from "./useReorderable";
import { PlaylistItem } from "./playlist-item.jsx";
import { type ActionType, type Song } from "./types";
import "./playlist.css";

interface PlaylistProps {
    songs: Song[];
}

type MoveCallback = (index: number) => (event: MouseEvent<HTMLButtonElement>) => void;

export function Playlist({songs}: PlaylistProps) {
    const [state, dispatch] = useReorderable(songs);

    const move = useCallback<MoveCallback>((index: number) => (evt:MouseEvent<HTMLButtonElement>) => {
        const type = evt.currentTarget.name as ActionType;
        dispatch({type, index});
    }, [dispatch])

    return (
        <ol>
            {state.map((song, index) => (
                <PlaylistItem key={song.id} song={song} index={index} move={move} />
            ))}
        </ol>
    )
}