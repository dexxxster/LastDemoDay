import Link from "next/link";
import styles from './Footer.module.css';
import { FaInstagram, FaPhoneAlt, FaTelegramPlane } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.divider}></div>
            <div className={styles.topSection}>
                <div className={styles.contacts}>
                    <h2 className={styles.title}>Контакты</h2>

                    <a href="tel:+998974326666" className={styles.phone}>+998 97 432 66 66</a>
                    <a href="mailto:alphasportsila@gmail.com" className={styles.email}>alphasportsila@gmail.com</a>

                    <p className={styles.address}>
                        Наш шоурум город Ташкент, Сергели 3 дом 26, Тренажерный зал ALPHA SPORT
                    </p>

                    <div className={styles.socials}>
                        <a href="https://www.instagram.com/alpha_sport_sergeli_gym" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                            <FaInstagram size={18} color="#000000" />
                        </a>

                        <a href="tel:+998974326666" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Telegram Call">
                            <FaPhoneAlt size={16} color="#000000" />
                        </a>

                        <a href="https://t.me/t.me/alphasporttechnologi" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Telegram">
                            <FaTelegramPlane size={18} color="#000000" />
                        </a>
                    </div>
                </div>

                <div className={styles.mapContainer}>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001.3460051469883!2d69.23213277489589!3d41.21422970671974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae610e2c52dbab%3A0x6c77a33f61cca7e2!2zQWxwaGEgU3BvcnQgU2VyZ2VseSBneW0gfCDQqNC-0YPRgNGD0LwgQUxQSEEgU1BPUlQgVEVDSE5PTE9HWQ!5e0!3m2!1sru!2s!4v1784041872762!5m2!1sru!2s" className={styles.map} loading="lazy" title="Карта Alpha Sport"></iframe>
                </div>
            </div>

            <div className={styles.bottomWrapper}>
                <div className={styles.bottomSection}>
                    <Link href='/' className={styles.logo}>
                        <img src="https://optim.tildacdn.one/tild6663-3165-4637-a262-616564383166/-/resize/204x/-/format/webp/alpha_sport.png.webp" alt="Alpha Sport" className={styles.logoImg} />
                    </Link> 

                    <nav className={styles.bottomNav}>
                        <ul className={styles.bottomNavList}>
                            <li><Link href='/gallery' className={styles.bottomNavLink}>ГАЛЕРЕЯ</Link></li>
                            <li><Link href='/cart' className={styles.bottomNavLink}>ТОВАРЫ</Link></li>
                            <li><Link href='/aboutus' className={styles.bottomNavLink}>О НАС</Link></li>
                            <li><Link href='/services' className={styles.bottomNavLink}>УСЛУГИ</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    )
}