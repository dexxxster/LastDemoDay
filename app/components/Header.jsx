'use client';

import Link from "next/link";
import styles from './Header.module.css';
import { useState } from "react";

export default function Header() { 
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.topRow}>
                <div className={styles.spacer}>
                    <img src="https://optim.tildacdn.one/tild3630-3739-4666-b663-383037646531/-/resize/400x/-/format/webp/CoddyCamp_logo_new_3.png.webp" alt="" className={styles.academyLogoImg} />
                </div>

                <div className={styles.logoContainer}>
                    <Link href='/' className={styles.logo}>
                        <img src="https://static.tildacdn.one/tild3663-3262-4262-b365-326361623361/IMG_9065.PNG" alt="" className={styles.logoImg} />
                    </Link>
                </div>
                
                <div className={styles.ctaContainer}>
                    <button className={styles.ctaBtn}>Оставить заявку</button>

                    <button className={`${styles.burger} ${isMenuOpen ? styles.burgerActive : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Открыть меню">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            <hr className={styles.divider} />

            <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                <ul className={styles.navList}>
                    <li><Link href='/' className={styles.navLink} onClick={closeMenu}>ГЛАВНАЯ</Link></li>
                    <li><Link href='/cart' className={styles.navLink} onClick={closeMenu}>ПРОДУКЦИЯ</Link></li>
                    <li><Link href='/services' className={styles.navLink} onClick={closeMenu}>УСЛУГИ</Link></li>
                    <li><Link href='/aboutus' className={styles.navLink} onClick={closeMenu}>О НАС</Link></li>
                    <li><Link href='/contact' className={styles.navLink} onClick={closeMenu}>КОНТАКТЫ</Link></li>
                    <li><Link href='/gallery' className={styles.navLink} onClick={closeMenu}>ГАЛЕРЕЯ</Link></li>
                    <li><Link href='/blog' className={styles.navLink} onClick={closeMenu}>БЛОГ</Link></li>
                    <li><Link href='/production' className={styles.navLink} onClick={closeMenu}>ПРОИЗВОДСТВО</Link></li>
                </ul>
            </nav>

            <hr className={styles.divider} />
        </header>
    )
}