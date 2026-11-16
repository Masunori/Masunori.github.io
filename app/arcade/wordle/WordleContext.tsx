"use client";

import { createContext, ReactNode, useContext, useState, useSyncExternalStore } from "react";
import { WordleEngine } from "./engine";

const WordleContext = createContext<WordleEngine | null>(null);

type WordleProviderProps = {
    children: ReactNode,
    eligibleWords: string[];
    allWords: string[];
}

export function WordleProvider({ children, eligibleWords, allWords }: WordleProviderProps) {
    const [engine] = useState(() => new WordleEngine(eligibleWords, allWords));

    return (
        <WordleContext.Provider value={engine}>
            {children}
        </WordleContext.Provider>
    )
}

export function useWordle() {
    const engine = useContext(WordleContext);
    if (!engine) {
        throw new Error('useWordle must be used inside a WordleProvider')
    }

    const state = useSyncExternalStore(
        engine.subscribe,
        engine.getSnapshot,
        engine.getServerSnapshot
    )

    return {
        ...state,
        addWord: engine.addWord,
        reset: engine.reset
    };
}