export enum Result {
    GREY = "grey",
    YELLOW = "yellow",
    GREEN = "green",
    UNUSED = "unused"
}

export type GameStatus = "WIN" | "LOSE" | "PENDING";

export type WordleState = {
    readonly targetWord: string;
    readonly guessedWordHistory: readonly string[];
    readonly resultsHistory: readonly (readonly Result[])[];
    readonly charToResult: ReadonlyMap<string, Result>;
    readonly status: GameStatus;
}