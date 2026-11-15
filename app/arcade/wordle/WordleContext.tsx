"use client";

import { createContext, ReactNode, useContext, useState, useSyncExternalStore } from "react";
import { WordleEngine } from "./engine";
import { GameStatus, Result } from "./types";

const WordleContext = createContext<WordleEngine | null>(null);

export function WordleProvider({ children, words }: { children: ReactNode, words: string[] }) {
    const [engine] = useState(() => new WordleEngine(words));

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