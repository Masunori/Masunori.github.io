"use client";

import { useCallback, useEffect, useState } from "react";
import { useWordle, WordleProvider } from "./WordleContext";
import styles from './page.module.css';
import { GameStatus, Result } from "./types";

function WordRow({ word, result }: { word: string, result: readonly Result[] }) {
    return <div className={styles.wordRow}>
        {[...word].map((c, i) => (
            <div key={i} className={`${styles.square} ${styles[result[i]]}`}>
                {c.toUpperCase()}
            </div>
        ))}
    </div>
}

const KEYBOARD_LAYOUT = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["enter", "z", "x", "c", "v", "b", "n", "m", "back"]
]

function Popup({ message }: { message: string }) {
    return <div className={styles.popup}>
        {message}
    </div>
}

type KeyboardProps = {
    charToResult: ReadonlyMap<string, Result>;
    onKeydown: (key: string) => void;
}

function Keyboard({ charToResult, onKeydown }: KeyboardProps) {
    return <div className={styles.keyboard}>
        {KEYBOARD_LAYOUT.map((row, i) => (
            <div key={i}>
                {row.map((c, j) => (
                    <button 
                        key={`${i}-${j}`}
                        className={`
                            ${styles.keyboardBtn} 
                            ${styles[c]}
                            ${styles[charToResult.get(c) ?? Result.UNUSED]}
                        `}
                        onClick={() => onKeydown(c === "back" ? "backspace" : c)}
                    >{c.toUpperCase()}</button>
                ))}
            </div>
        ))}
    </div>
}

type ResetPopupProp = {
    status: GameStatus;
    reset: () => void;
    targetWord: string;
}

function ResetPopup({ status, reset, targetWord }: ResetPopupProp) {
    useEffect(() => {
        const handleEnter = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() !== "enter") return;

            reset();
        }

        document.addEventListener("keydown", handleEnter);
        return () => {
            document.removeEventListener("keydown", handleEnter);
        }
    }, []);

    return <div className={styles.resetPopup}>
        <h2>{status === "WIN" ? "Congratulations!" : ""} The word is {targetWord.toUpperCase()}</h2>
        <button onClick={reset}>Reset</button>
    </div>
}

export default function WordleClient() {
    const { guessedWordHistory, resultsHistory, charToResult, status, addWord, reset, targetWord } = useWordle();

    const [guess, setGuess] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    
    const [activeWordRow, setActiveWordRow] = useState<number>(0);

    const guessedWordHistoryPadded = guessedWordHistory.concat(new Array(6 - guessedWordHistory.length).fill("     "));
    const resultsHistoryPadded = resultsHistory.concat(
        new Array(6 - resultsHistory.length).fill(
            new Array(5).fill(Result.UNUSED)
        )
    );

    const [delayedStatus, setDelayedStatus] = useState<GameStatus>(status);

    useEffect(() => {
        if (status === "PENDING") return;

        const delayStatus = setTimeout(() => {
            setDelayedStatus(status);
        }, 2000);

        if (status === "LOSE") {
            setMessage(targetWord.toUpperCase());
        }

        if (status === "WIN") {
            switch (activeWordRow) {
                case 1:
                    setMessage("Genius");
                    break;
                case 2:
                    setMessage("Magnificent");
                    break;
                case 3:
                    setMessage("Impressive");
                    break;
                case 4:
                    setMessage("Splendid");
                    break;
                case 5:
                    setMessage("Great");
                    break;
                case 6:
                    setMessage("Phew");
                    break;
            }
        }

        return () => {
            clearTimeout(delayStatus);
        }
    }, [status]);

    useEffect(() => {
        reset();
    }, []);

    function clientReset() {
        setGuess("");
        setMessage("");
        setActiveWordRow(0);
        setDelayedStatus("PENDING");
    }

    const handleKey = useCallback((key: string): void => {
        key = key.toLowerCase();

        if (key === "backspace") {
            setGuess(w => w.substring(0, Math.max(0, w.length - 1)));
        } else if (key === "enter") {
            if (!addWord(guess)) {
                setMessage("NOT IN WORD LIST");
                return;
            };

            setActiveWordRow(r => r + 1);
            setGuess("");
        } else if (/^[a-z]$/.test(key)) {
            setGuess(w => w.length >= 5 ? w : w + key);
        }
    }, [guess, addWord]);

    useEffect(() => {
        const handleKeystroke = (e: KeyboardEvent) => {
            handleKey(e.key);
        }

        document.addEventListener("keydown", handleKeystroke);

        return () => {
            document.removeEventListener("keydown", handleKeystroke);
        };
    }, [handleKey]);

    // close popup after some time
    useEffect(() => {
        if (message === "") return;
 
        const closeError = setTimeout(() => {
            setMessage("");
        }, 3000);
 
        return () => {
            clearTimeout(closeError);
        }
    }, [message]);

    return (
        <div className={styles.page}>
            <h1>Wordle!</h1>
            <ul className={styles.wordRows}>
                {guessedWordHistoryPadded.map((word, i) => {
                    const w = i != activeWordRow
                            ? word
                            : Array(5 - guess.length).fill(" ").reduce((acc, curr) => acc + curr, guess);

                    return (
                        <li key={`${word}-${i}`}>
                            <WordRow word={w} result={resultsHistoryPadded[i]} />
                        </li>
                    );
                })}
            </ul>
            <Keyboard charToResult={charToResult} onKeydown={handleKey} />
            { message !== "" && <Popup message={message} /> }
            { delayedStatus !== "PENDING" && <ResetPopup 
                status={delayedStatus} 
                reset={() => { reset(); clientReset(); }} 
                targetWord={targetWord} 
            /> }
        </div>
    )
}