export interface Song {
  id: number;
  title: string;
  artist: string;
};

export type Action =
  | { type: "up"; index: number }
  | { type: "down"; index: number }
  | { type: "top"; index: number }
  | { type: "bottom"; index: number };

export type ActionType = Action["type"];