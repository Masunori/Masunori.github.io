"use client";

import { ReactNode } from "react";
import { LogProvider } from "./context/LogContext";
import Navbar from "@/app/components/navbars/Navbar";
import BlankBackground from "@/app/components/backgrounds/BlankBackground";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <BlankBackground>
            <LogProvider>
                <Navbar activeOption="taiko" />
                {children}
            </LogProvider>
        </BlankBackground>
    )
}