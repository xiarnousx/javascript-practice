import { type MouseEvent, memo } from "react";
import {
    BiSolidUpArrowAlt as Up,
    BiSolidDownArrowAlt as Down,
    BiSolidArrowToTop as Top,
    BiSolidArrowToBottom as Bottom
} from "react-icons/bi";
import { type Song } from "./types";

interface PlaylistItemProps {
    song: Song;
    index: number;
    move: (index: number) => (evt: MouseEvent<HTMLButtonElement>) => void;
};

export const PlaylistItem = memo(({song, index, move}: PlaylistItemProps) => {
    const onClick = move(index);


    return (
        <li>
            <span>{index + 1}</span>
            <p>
                <strong>{song.title}</strong> by <em>{song.artist}</em>
            </p>
            <button name="up" onClick={onClick}><Up /></button>
            <button name="down" onClick={onClick}><Down /></button>
            <button name="top" onClick={onClick}><Top /></button>
            <button name="bottom" onClick={onClick}><Bottom /></button>
        </li>
    );
});