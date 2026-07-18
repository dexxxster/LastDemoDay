'use client';

import { useEffect, useState } from 'react';
import { POPULAR_PRODUCTS } from '../productsData';
import Link from 'next/link';
import styles from './page.module.css';

function ProductCard({ product, onAddToCart }) {
    const [count, setCount] = useState(1);

    const decrement = () => {
        setCount(prev => (prev > 1 ? prev - 1 : prev));
    };

    const increment = () => {
        setCount(prev => prev + 1);
    };

    return (
        <div className={styles.card}>
            <div className={styles.cardImageBlock}>
                <img src={product.image} alt={product.title} className={styles.cardImg} />
            </div>

            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <p className={styles.cardPrice}>{product.price.toLocaleString()} UZS</p>
                <p className={styles.cardDescription}>{product.description}</p>

                <Link href={`/products/${product.id}`} className={styles.cardMoreBtn}>Подробнее</Link>

                <div className={styles.cardActionRow}>
                    <div className={styles.counter}>
                        <button
                            onClick={decrement}
                            className={styles.counterBtn}
                            disabled={count <= 1}
                        >
                            &minus;
                        </button>

                        <span className={styles.counterValue}>{count}</span>

                        <button onClick={increment} className={styles.counterBtn}>+</button>
                    </div>

                    <button
                        className={styles.addToCartBtn}
                        onClick={() => onAddToCart(product, count)}
                    >
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function CatalogPage() {

    const cardsData = [
        {
            id: 1,
            title: 'Беговые дорожки и кардио тренажеры в Ташкенте',
            description: 'Беговые дорожки, эллипсоиды и кардио тренажеры для тренажерных залов.',
            image: 'https://static.tildacdn.one/tild3635-6233-4433-a162-396435623432/begovaya-dorojka-tas.webp',
            link: '/cardio-trenajery'
        },

        {
            id: 2,
            title: 'Силовые скамьи и стойки для тренажеров в Ташкенте',
            description: 'Скамьи для жима лежа и стойка для силовых тренировок.',
            image: 'https://static.tildacdn.one/tild3539-3262-4635-a138-326236333362/trenajery-v-tashkene.webp',
            link: '/silovye-skami'
        },

        {
            id: 3,
            title: 'Грузоблочные тренажеры в Ташкенте',
            description: 'Блочные тренажеры для силовых тренировок.',
            image: 'https://static.tildacdn.one/tild3762-3564-4865-b863-653637663633/gruzublochnie-trenaj.webp',
            link: '/gruzoblochnye-trenajery'
        },

        {
            id: 4,
            title: 'Тренажеры на свободных весах в Ташкенте',
            description: 'Тренажеры в Ташкенте на свободных весах для фитнесс центров и тренажерных залов.',
            image: 'https://static.tildacdn.one/tild6165-6566-4733-b965-616263323636/trenajery-na-svobony.webp',
            link: '/trenajery-na-svobodnyh-vesah'
        },

        {
            id: 5,
            title: 'Стойки и подставки для тренажеров в Ташкенте',
            description: 'Стойки для штанг, дисков и гантелей.',
            image: 'https://static.tildacdn.one/tild3834-6637-4039-a233-653436316364/stoyki-dly-ganteley-.webp',
            link: '/stoyki-dlya-shtangi'
        },

        {
            id: 6,
            title: 'Комплектующие для тренажеров в Ташкенте',
            description: 'Гантели, грифвы и диски для силовых тренировок.',
            image: 'https://static.tildacdn.one/tild3166-6432-4466-b463-326162383363/trenajery-tashkent-p.webp',
            link: '/diski-grify-ganteli'
        },

        {
            id: 7,
            title: 'Кроссфит станции в Ташкенте',
            description: 'Многофункциональные станции для функционального тренинга.',
            image: 'https://static.tildacdn.one/tild3939-6336-4333-b161-616266373363/crossfit-stansiya-ta.webp',
            link: '/krossfit'
        },

        {
            id: 8,
            title: 'Функциональное оборудование для тренировок в Ташкенте',
            description: 'Резиновое покрытие, тренировочные канаты и оборудование.',
            image: 'https://i.ibb.co/P7X6M0v/wmremove-transformed.jpg',
            link: '/funkcionalnoe-oborudovanie'
        },
    ];

    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [authError, setAuthError] = useState('');
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        async function checkSession() {
            try {
                const res = await fetch('/api/auth/session');

                if (!res.ok) {
                    return;
                }

                const data = await res.json();

                if (data && data.user) {
                    setFullName(data.user.name);
                }
            } catch (err) {
                console.error('Не удалось проверить сессию', err);
            }
        }
        checkSession();
    }, []);

    const handleAddToCart = (product, quantity) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }

            return [...prevItems, { id: product.id, title: product.title, price: product.price, image: product.image, quantity }];
        });

        setIsCartOpen(true);
    };

    const updateCartQuantity = (id, delta) => {
        setCartItems(prev =>
            prev.map(item => {
                if (item.id === id) {
                    const newQty = item.quantity + delta;
                    return newQty >= 1 ? { ...item, quantity: newQty } : item;
                }
                return item;
            })
        );
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const totalSum = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleOrderSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, phone }),
            });

            const data = await res.json();

            if (!res.ok) {
                setAuthError(data.message);
                return;
            }

            setIsSending(true);

            setTimeout(() => {
                setIsSending(false);
                alert('Заказ ужке в пути, ожидайте');

                setCartItems([]);
                setFullName('');
                setPhone('');
                setAuthError('');
                setIsCartOpen(false);
            }, 2000);
        } catch (err) {
            setAuthError('Не удалось связаться с сервером');
        }
    };

    return (
        <>
            <div className={styles.catalogContainer}>
                <div className={styles.heroBanner}>
                    <div className={styles.heroOverplay}>
                        <h1 className={styles.heroTitle}>Грузоблочные тренажеры для тренажерных залов</h1>
                        <p className={styles.heroSubtitle}>Разнообразие тренажеров на свободных весах в Узбекистане: мощные решения для вашего фитнеса. Инновационные технологии и высокая производительность для достижения ваших спортивных целей</p>
                    </div>
                </div>
            </div>

            <div className={styles.yellowBar}>
                <div className={styles.yellowBarContent}>
                    <h2 className={styles.yellowBarTitle}>Грузоблочные тренажеры в Узбекистане</h2>
                </div>
            </div>

            <div className={styles.productsSection}>
                <div className={styles.productsGrid}>
                    {POPULAR_PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                    ))}
                </div>
            </div>

            <div className={styles.yellowBar}>
                <div className={styles.yellowBarContent}>
                    <h2 className={styles.yellowBarTitle}>Смотрите так же</h2>
                </div>
            </div>

            <div className={styles.categoriesSection}>
                <div className={styles.grid}>
                    {cardsData.map((card) => (
                        <div key={card.id} className={styles.cardHero}>
                            <div className={styles.cardImageContainer}>
                                <img src={card.image} alt={card.title} className={styles.cardImage} />
                            </div>

                            <div className={styles.cardContentHero}>
                                <h3 className={styles.cardTitleHero}>{card.title}</h3>
                                <p className={styles.cardDescriptionHero}>{card.description}</p>
                                <Link href={card.link} className={styles.cardBtn}>
                                    КАТАЛОГ
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.footerDescriptionBlock}>
                    <span className={styles.brandSubtitle}>ALPHA SPORT TECHNOLOGY</span>
                    <h2 className={styles.footerDescriptionTitle}>Грузоблочные тренажеры для тренажерных залов</h2>

                    <div className={styles.footerDescriptionText}>
                        <p>Грузоблочные тренажеры являются важной частью оборудования любого современного тренажерного зала. Они позволяют безопасно выполнять силовые упражнения и подходят для спортсменов любого уровня подготовки.</p>

                        <p>Для полноценного оснащения тренажерного зала также используются <span className={styles.highlightOrange}>тренажеры на свободных весах</span>, которые позволяют выполнять базовые силовые упражнения, а также <span className={styles.highlightOrange}>стойки и силовые рамы</span> для работы со штангой. Кроме того, многие фитнес клубы дополняют силовую зону <span className={styles.highlightOrange}>кардио оборудованием</span>, которое помогает разнообразить тренировки и повысить эффективность тренировочного процесса.</p>
                    </div>
                </div>
            </div>

            {isCartOpen && (
                <div className={styles.modalOverplay}>
                    <div className={styles.modalContent}>
                        <button className={styles.closeModalBtn} onClick={() => setIsCartOpen(false)}>
                            &times;
                        </button>

                        <h2 className={styles.modalHeading}>Ваш заказ:</h2>

                        {cartItems.length === 0 ? (
                            <p className={styles.emptyCartText}>Корзина пуста</p>
                        ) : (
                            <>
                                <div className={styles.cartItemsList}>
                                    {cartItems.map((item) => (
                                        <div key={item.id} className={styles.cartItemRow}>
                                            <img src={item.image} alt={item.title} className={styles.cartItemImg} />

                                            <div className={styles.cartItemInfo}>
                                                <span className={styles.cartItemName}>{item.title}</span>
                                            </div>

                                            <div className={styles.cartItemCounter}>
                                                <button onClick={() => updateCartQuantity(item.id, -1)}>
                                                    &minus;
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button onClick={() => updateCartQuantity(item.id, 1)}>
                                                    +
                                                </button>
                                            </div>

                                            <span className={styles.cartItemPrice}>
                                                {(item.price * item.quantity).toLocaleString()} UZS
                                            </span>

                                            <button className={styles.deleteItemBtn} onClick={() => removeFromCart(item.id)}>
                                                &times;
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className={styles.subTotalRow}>
                                    Сумма: <strong>{totalSum.toLocaleString()} UZS</strong>
                                </div>

                                <form onSubmit={handleOrderSubmit} className={styles.orderForm}>
                                    <div className={styles.formGroup}>
                                        <label>Имя Фамилия</label>

                                        <input
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder='Введите Имя и Фамилию (например, Альберт Кинг)'
                                            required
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label>Номер телефона</label>

                                        <input
                                            type="text"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder='+998 XX XXX XX XX (например, +998888888888)'
                                            required
                                        />
                                    </div>

                                    {authError && <p className={styles.formError}>{authError}</p>}

                                    <div className={styles.totalFinalRow}>
                                        Итоговая сумма: <strong>{totalSum.toLocaleString()} UZS</strong>
                                    </div>

                                    <button
                                        type='submit'
                                        className={isSending ? styles.orderSubmitBtnDisabled : styles.orderSubmitBtn}
                                        disabled={isSending}
                                    >
                                        {isSending ? 'Отправка...' : 'Оставить заявку'}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>

            )}
        </>
    );
}