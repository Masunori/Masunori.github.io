import { WordleEngine } from './engine';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import WordleClient from './WordleClient';
import { WordleProvider } from './WordleContext';

export default function Page() {
    const eligibleWords: string[] = readFileSync(
        path.join(process.cwd(), "/app/arcade/wordle/eligible_words.txt"),
        "utf-8"
    ).split("\n");

    const allWords: string[] = readFileSync(
        path.join(process.cwd(), "/app/arcade/wordle/all_words.txt"),
        "utf-8"
    ).split("\n");

    return (
        <WordleProvider eligibleWords={eligibleWords} allWords={allWords}>
            <WordleClient />
        </WordleProvider>
    )
}