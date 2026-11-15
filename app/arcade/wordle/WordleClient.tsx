"use client";

import { useWordle, WordleProvider } from "./WordleContext";
import styles from './page.module.css';
import { Result } from "./types";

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

function Keyboard({ charToResult }: { charToResult: ReadonlyMap<string, Result> }) {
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
                    >{c.toUpperCase()}</button>
                ))}
            </div>
        ))}
    </div>
}

export default function WordleClient() {
    const { guessedWordHistory, resultsHistory, charToResult, status, addWord, reset } = useWordle();

    const guessedWordHistoryPadded = guessedWordHistory.concat(new Array(6 - guessedWordHistory.length).fill("     "));
    const resultsHistoryPadded = resultsHistory.concat(
        new Array(6 - resultsHistory.length).fill(
            new Array(5).fill(Result.UNUSED)
        )
    );

    

    return (
        <div className={styles.page}>
            <h1>Wordle!</h1>
            <ul className={styles.wordRows}>
                {guessedWordHistoryPadded.map((word, i) => (
                    <li key={`${word}-${i}`}>
                        <WordRow word={word} result={resultsHistoryPadded[i]} />
                    </li>
                ))}
                {/* <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} />
                <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} />
                <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} />
                <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} />
                <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} />
                <WordRow word="hello" result={new Array(5).fill(Result.GREEN)} /> */}
            </ul>
            <Keyboard charToResult={charToResult} />
        </div>
    )
}