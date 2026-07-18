import React from 'react';
import styles from './page.module.css';
import Link from 'next/link';

const About = () => {
    return (
        <>
            <main className={styles.hero}>
                <div className={styles.overplay}></div>

                <div className={styles.content}>
                    <h1 className={styles.title}>Тренажеры в Узбекистане от производителей</h1>

                    <p className={styles.subtitle}>более 20 лет на рынке, гарантия качества, высокая скорость производства тренажеров</p>

                    <Link href='/cart' className={styles.btn}>Посмотреть каталог</Link>
                </div>
            </main>

            <div className={styles.infoSection}>
                <div className={styles.infoRow}>
                    <div className={styles.infoTextColumn}>
                        <span className={styles.sectionSubtitle}>О  ALPHA SPORT TECHNOLOGY</span>
                        <h2 className={styles.sectionHeading}>Производство и продажа тренажеров в Узбекистане: ALPHA SPORT TECHNOLOGY</h2>

                        <div className={styles.sectionText}>
                            <p>Компания ALPHA SPORT TECHNOLOGY успешно производит и поставляет выдающееся тренажерное оборудование в Ташкенте. Наши тренажеры нашли признание среди профессионалов, стремящихся к максимальной физической силе, а также среди любителей, поддерживающих свою форму. Наша продукция пользуется популярностью не только в Узбекистане, но и за его пределами. Фитнес-центры, оздоровительные комплексы, а также ведомства силовых структур выбирают ALPHA SPORT TECHNOLOGY благодаря долговечности, простоте ремонта и высокой эффективности.</p>

                            <p>Тренажеры ALPHA SPORT TECHNOLOGY в Ташкенте предоставляют уникальные возможности для реабилитации спортсменов, обеспечивая равномерную нагрузку на все части тела. Их четкая конструкция и безопасность делают их идеальным выбором для достижения силовых рекордов использования наших тренажеров.</p>
                        </div>
                    </div>
                    <div className={styles.infoImageColumn}>
                        <img src="https://static.tildacdn.one/tild6333-3634-4334-b436-653638376636/44.jpg" alt="" className={styles.infoImg} />
                    </div>
                </div>

                <div className={`${styles.infoRow} ${styles.infoRowReverse}`}>
                    <div className={styles.infoTextColumn}>
                        <h2 className={styles.sectionHeading}>Сервисная служба ALPHA SPORT TECHNOLOG</h2>

                        <div className={styles.sectionText}>
                            <p>Сервисная служба ALPHA SPORT TECHNOLOG предоставляет высококвалифицированных профессионалов для гарантийного и послегарантийного обслуживания. Бесплатные консультации, возможность заказа запчастей, а также проектирование тренажерных залов и спортивных комплексов – все это делает нас уникальными. Наши опытнейшие специалисты помогут в выборе оборудования и его правильном размещении, обеспечивая комплексный сервис для наших клиентов.</p>
                        </div>
                    </div>
                    <div className={styles.infoImageColumn}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-AOd5k6Wptu3MKDRTTXW0JfD1pw7cK1rD3LF35Y9F6ldxCskM" alt="" className={styles.infoImg} />
                    </div>
                </div>
                <div className={styles.infoRow}>
                    <div className={styles.infoTextColumn}>
                        <span className={styles.sectionSubtitle}>ALPHA SPORT TECHNOLOGY</span>
                        <h2 className={styles.sectionHeading}>Продажа тренажеров в Узбекистане: Почему ALPHA SPORT TECHNOLOGY?</h2>

                        <div className={styles.sectionText}>
                            <p>ALPHA SPORT TECHNOLOGY - динамично развивающаяся компания, привлекающая клиентов из разных стран. Наши тренажеры успешно используются в Узбекистане и на постсоветском пространстве. Невысокая стоимость делает их доступными не только для фитнес-центров, но и для любителей занятий спортом в домашних условиях. Множество любителей спорта уже выбрали ALPHA SPORT TECHNOLOGY, подтверждая простоту и эффективность использования наших тренажеров.</p>
                        </div>
                    </div>
                    <div className={styles.infoImageColumn}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0v90F81_RVnUweoAuaOcfomY0iyxy_DHQ8R0LPDnD9GSQTGcU" alt="" className={styles.infoImg} />
                    </div>
                </div>
            </div>

            <div className={styles.statsSection}>
                <div className={styles.statsOverplay}></div>

                <div className={styles.statsContent}>
                    <h2 className={styles.statsTitle}>О нас в цифрах</h2>
                    <p className={styles.statsSubtitle}>За более 15 лет на рынке наши достижения</p>

                    <div className={styles.statsGrid}>
                        <div className={styles.statsItem}>
                            <span className={styles.statNumber}>200+</span>
                            <p className={styles.statDesc}>Реализованных проектов</p>
                        </div>

                        <div className={styles.statsItem}>
                            <span className={styles.statNumber}>9000+</span>
                            <p className={styles.statDesc}>Произведено единиц оборудование</p>
                        </div>

                        <div className={styles.statsItem}>
                            <span className={styles.statNumber}>120+</span>
                            <p className={styles.statDesc}>Товаров доступно для вас и с каждым годом эта цифра растет!</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About;