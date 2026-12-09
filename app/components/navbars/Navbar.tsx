"use client";

import { useId, useState } from 'react';
import styles from './navbar.module.css';

type NavbarOption = "home" | "projects" | "taiko" | "cosplay" | "blog" | "arcade" | "";

const links = [
    { option: "home", href: "/", label: "Home" },
    { option: "arcade", href: "/arcade", label: "Arcade" },
    { option: "blog", href: "/blog", label: "Blog" },
    { option: "cosplay", href: "/cosplay", label: "Cosplay" },
    { option: "projects", href: "/projects", label: "Projects & Random Stuff" },
] as const;

export default function Navbar({ activeOption }: { activeOption: NavbarOption }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const menuId = useId();

    return (
        <nav className={`${styles.navbar} ${activeOption === 'cosplay' ? styles.pink : ''}`}>
            <div className={styles.logo}>Nori</div>
            <button
                type="button"
                className={styles.dropdownButton}
                aria-expanded={isDropdownOpen}
                aria-controls={menuId}
                onClick={() => setIsDropdownOpen(open => !open)}
            >
                Menu
            </button>
            <ul
                id={menuId}
                className={`${styles.navLinks} ${styles.dropdownMenu} ${isDropdownOpen ? styles.show : ''}`}
            >
                {links.map(({ option, href, label }) => (
                    <li key={option} className={activeOption === option ? styles.active : ""}>
                        <a href={href} aria-current={activeOption === option ? "page" : undefined}>
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
