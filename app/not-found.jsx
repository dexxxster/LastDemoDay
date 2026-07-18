import React from "react";
import Link from "next/link";
import styles from './not-found.module.css';

const NotFound = () => {
    return (
        <main className={styles.notFoundHero}>
            <div className={styles.overlay}></div>

            <div className={styles.content}>
                <h1 className={styles.code}>404</h1>
                <h2 className={styles.title}>OOPS! ERROR</h2>
                <p className={styles.subtitle}>такой страницы не существует</p>
                <Link href='/' className={styles.btn}>главная страница</Link>
            </div>
        </main>
    );
};

export default NotFound;