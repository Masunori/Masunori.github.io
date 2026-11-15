import { WordleEngine } from './engine';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import WordleClient from './WordleClient';
import { WordleProvider } from './WordleContext';

export default function Page() {
    const words: string[] = readFileSync(
        path.join(process.cwd(), "/app/arcade/wordle/words.txt"),
        "utf-8"
    ).split("\n");

    return (
        <WordleProvider words={words}>
            <WordleClient />
        </WordleProvider>
    )
}