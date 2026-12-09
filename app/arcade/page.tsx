import styles from './page.module.css';

export default function Page() {
    return <div className={styles.page}>
        <h1>Arcade</h1>
        <ul>
            <li>
                <a href='/arcade/wordle'>Wordle</a>
            </li>
            <li>
                <a href='/arcade/taiko'>Taiko</a>
            </li>
        </ul>
    </div>
}