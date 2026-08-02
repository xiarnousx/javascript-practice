import "./highscore.css";
import { type Entry } from "../types";
import { HighscoreEntry } from "./HighscoreEntry";
import { Paginable } from "../paginate/paginable";

const ENTRIES: Entry[] = [
  { name: "Augustus Caesar", points: 2500 },
  { name: "Hammurabi", points: 2250 },
  { name: "Abraham Lincoln", points: 2000 },
  { name: "Winston Churchill", points: 1900 },
  { name: "Nelson Mandela", points: 1800 },
  { name: "Catherine the Great", points: 1700 },
  { name: "Ashoka", points: 1600 },
  { name: "Marcus Aurelius", points: 1500 },
  { name: "Lech Wałęsa", points: 1400 },
  { name: "Hatsheput", points: 1300 },
  { name: "Charles de Gaulle", points: 1200 },
  { name: "Eleanor of Aquitane", points: 1100 },
  { name: "Ivan the Terrible", points: 1000 },
];

export function HighscoreList() {
    return (
        <>
            <h1>High Scores</h1>
            <Paginable className="highscores" items={ENTRIES} Renderer={HighscoreEntry} />
        </>
    )
}