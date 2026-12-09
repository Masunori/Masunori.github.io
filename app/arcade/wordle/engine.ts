import { GameStatus, Result, WordleState } from './types';

class WordleError extends Error {
    constructor(message: string) {
        super("Wordle Error:" + message);
        this.name = "WordleError";
        Object.setPrototypeOf(this, WordleError.prototype);
    }
}

function count(w: string, c: string): number {
    let freq: number = 0;

    for (const char of w) {
        if (char === c) {
            freq++;
        }
    }

    return freq;
}

function toFreqMap(word: string): Map<string, number> {
    const freqMap = new Map<string, number>();

    for (const c of word) {
        const f = freqMap.get(c);
        freqMap.set(c, f ? f + 1 : 1);
    }

    return freqMap;
}

export class WordleEngine {
    private eligibleWords: string[];
    private allWords: Set<string>;
    private targetWord: string = "";

    private static _alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

    private snapshot: WordleState = {
        targetWord: "",
        guessedWordHistory: [],
        resultsHistory: [],
        charToResult: new Map<string, Result>(),
        status: "PENDING"
    };

    private readonly initialSnapshot = this.getInitialSnapshot();

    private _listeners = new Set<() => void>();

    constructor(eligibleWords: string[], allWords: string[]) {
        this.eligibleWords = eligibleWords;
        this.allWords = new Set(allWords);
    }

    public subscribe = (listener: () => void): (() => void) => {
        this._listeners.add(listener);

        return () => {
            this._listeners.delete(listener);
        };
    }

    private notify = () => {
        this._listeners.forEach(l => l());
    }

    public getSnapshot = (): WordleState => this.snapshot;
    public getServerSnapshot = (): WordleState => this.initialSnapshot;

    public getInitialSnapshot(): WordleState {
        const newCharToResult = new Map<string, Result>();
        WordleEngine._alphabet.forEach(c => { newCharToResult.set(c, Result.UNUSED) })

        return {
            targetWord: this.targetWord,
            guessedWordHistory: [],
            resultsHistory: [],
            charToResult: newCharToResult,
            status: "PENDING"
        }
    }

    public reset = () => {
        const idx = Math.floor(Math.random() * this.eligibleWords.length);
        this.targetWord = this.eligibleWords[idx];
        this.snapshot = this.getInitialSnapshot();
        this.notify();
    }

    /**
     * Decrements the frequency of a character in a frequency map.
     * 
     * @param freqMap The frequency map of characters.
     * @param c The character to decrement the frequency of.
     * @returns `true` if the character was found and decremented, `false` otherwise.
     * 
     * @remarks
     * If the character's frequency is 1, it will be removed from the map.
     * If the character is not found in the map, it will return `false`.
     * 
     * @example
     * ```ts
     * const freqMap = new Map([['a', 2], ['b', 1]]);
     * console.log(tryDecrement(freqMap, 'a')); // true, freqMap is now Map { 'a' => 1, 'b' => 1 }
     * console.log(tryDecrement(freqMap, 'b')); // true, freqMap is now Map { 'a' => 1 }
     * console.log(tryDecrement(freqMap, 'c')); // false, freqMap remains unchanged
     * ```
     */
    private tryDecrement = (freqMap: Map<string, number>, c: string): boolean => {
        const f = freqMap.get(c);

        if (!f) {
            return false;
        }

        if (f <= 1) {
            freqMap.delete(c);
        } else {
            freqMap.set(c, f - 1);
        }

        return true;
    }

    /**
     * Adds a word to the game.
     * 
     * @param guessWord The guessed word to add. It must be a 5-letter alphabetical string.
     * @returns `true` if the word was successfully added, `false` otherwise.
     */
    public addWord = (guessWord: string): boolean => {
        guessWord = guessWord.toLowerCase();

        if (this.snapshot.status !== "PENDING") return false;
        if (!/^[a-zA-Z]{5}$/.test(guessWord)) return false;
        if (!this.allWords.has(guessWord)) return false;

        const result: Result[] = new Array(5).fill(Result.GREY);
        const newCharToResult = new Map(this.snapshot.charToResult);

        [...guessWord].forEach(c => {
            if (newCharToResult.get(c) === Result.UNUSED) {
                newCharToResult.set(c, Result.GREY);
            }
        })

        const targetFreqMap = toFreqMap(this.targetWord);

        let greenCount = 0;

        // green pass
        for (let i = 0; i < 5; i++) {
            const guessChar = guessWord.charAt(i);
            if (guessChar === this.targetWord.charAt(i)) {
                result[i] = Result.GREEN;
                newCharToResult.set(guessChar, Result.GREEN);
                this.tryDecrement(targetFreqMap, guessChar);
                greenCount++;
            }
        }

        // yellow pass
        for (let i = 0; i < 5; i++) {
            if (result[i] === Result.GREEN) continue;

            const guessChar = guessWord.charAt(i);

            if (this.tryDecrement(targetFreqMap, guessChar)) {
                result[i] = Result.YELLOW;

                if (newCharToResult.get(guessChar) !== Result.GREEN) {
                    newCharToResult.set(guessChar, Result.YELLOW);
                }
            } else if (![Result.GREEN, Result.YELLOW].includes(newCharToResult.get(guessChar) as Result)) {
                newCharToResult.set(guessChar, Result.GREY);
            }
        }

        const status = greenCount === 5 
            ? "WIN" 
            : this.snapshot.guessedWordHistory.length >= 5
                ? "LOSE" 
                : "PENDING";

        this.snapshot = {
            targetWord: this.targetWord,
            guessedWordHistory: [...this.snapshot.guessedWordHistory, guessWord],
            resultsHistory: [...this.snapshot.resultsHistory, result],
            charToResult: newCharToResult,
            status,
        };

        console.table(this.snapshot);

        this.notify();
        return true;
    }
}

export class WordleSolver {
    private words: string[];

    constructor(words: string[]) {
        this.words = words;
    }

    private include(c: string, f: number): void {
        if (c.length != 1) {
            throw new WordleError("Tested character must be of length 1.");
        }

        if (!/^[a-zA-Z]+$/.test(c)) {
            throw new WordleError("Tested character must be alphabetical.")
        }

        if (f < 1 || f > 5 || f % 1 != 0) {
            throw new WordleError("Tested frequency must be 1, 2, 3, 4 or 5.")
        }

        c = c.toLowerCase();

        if (f === 0) {
            this.words = this.words.filter(w => !w.includes(c));
        } else {
            this.words = this.words.filter(w => count(w, c) >= f);
        }
    }

    private at(c: string, p: number): void {
        if (c.length != 1) {
            throw new WordleError("Tested character must be of length 1.");
        }

        if (!/^[a-zA-Z]+$/.test(c)) {
            throw new WordleError("Tested character must be alphabetical.")
        }

        if (p < 0 || p > 4 || p % 1 != 0) {
            throw new WordleError("Tested position must be 0, 1, 2, 3 or 4.")
        }

        this.words = this.words.filter(w => w.charAt(p) == c);
    }

    public filter(w: string, r: Result[]): void {
        const guessFreqMap = new Map<string, number>();

        for (let i = 0; i < 4; i++) {
            const c = w.charAt(i);

            if (r[i] === Result.GREY) {
                if (!guessFreqMap.has(c)) {
                    guessFreqMap.set(c, 1);
                } else {
                    if (r[i] === Result.GREEN) {
                        this.at(c, i);
                    }

                    const f = guessFreqMap.get(c);
                    guessFreqMap.set(c, f ? f + 1 : 1);
                }
            }
        }

        for (const k of guessFreqMap) {
            this.include(k[0], k[1]);
        }
    }
}