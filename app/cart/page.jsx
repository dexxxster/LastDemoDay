'use client';

import { useEffect, useState } from 'react';
import { MANY_PRODUCTS } from '../productsData';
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
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = MANY_PRODUCTS.filter((product) => {
        const productName = product.title.toLowerCase();
        const search = searchQuery.toLowerCase();
        return productName.includes(search);
    });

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
                        <h1 className={styles.heroTitle}>Тренажеры в Ташкенте — производители тренажерных залов ALPHA SPORT TECHNOLOGY</h1>
                        <p className={styles.heroSubtitle}>Профессиональные тренажеры в Узбекистане от производителя ALPHA SPORT. Силовые тренажеры, стойки, гантели и оборудование для фитнес-клубов и тренажерных залов.</p>
                        <button className={styles.ctaBtn}>Оставить заявку</button>
                    </div>
                </div>
            </div>

            <div className={styles.yellowBar}>
                <div className={styles.yellowBarContent}>
                    <h2 className={styles.yellowBarTitle}>Профессиональное кардиооборудование</h2>
                </div>
            </div>

            <div className={styles.productsSection}>
                <div className={styles.searchWrapper}>
                    <input
                        type='text'
                        placeholder='Поиск по названию тренажера...🔍︎'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />

                    {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className={styles.clearSearch}>
                            &times;
                        </button>
                    )}
                </div>
                <div className={styles.productsGrid}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))
                    ) : (
                        <p className={styles.noResults}>Товар с таким названием к сожалению не найден, попробуйте снова</p>
                    )}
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

                <div className={styles.seoTextSection}>
                    <div className={styles.divider}></div>

                    <div className={styles.seoContainer}>
                        <h2 className={styles.seoTitle}>Тренажеры в Ташкенте и по всему Узбекистану</h2>

                        <div className={styles.seoContent}>
                            <p>Компания <strong>ALPHA SPORT TECHNOLOGY</strong> занимается производством и продажей профессионального спортивного оборудования для фитнес-клубов, тренажерных залов и спортивных комплексов. У нас можно купить <strong>тренажеры в Ташкенте</strong> напрямую от производителя. Мы разрабатываем и изготавливаем силовые тренажеры, кардио оборудование и аксессуары для профессиональных тренировок. Наши тренажеры используются в коммерческих фитнес-центрах, спортивных клубах и тренажерных залах по всему Узбекистану.</p>

                            <p>Тренажеры в Узбекистане от производителя Мы производим <strong>профессиональные тренажеры в Узбекистане</strong> с учетом высокой нагрузки и ежедневной эксплуатации в фитнес-клубах. Оборудование ALPHA SPORT отличается прочной конструкцией, надежными механизмами и современным дизайном. В каталоге представлены силовые тренажеры, <span className={styles.orangeText}>грузоблочные станции</span>, <span className={styles.orangeText}>оборудование на свободных весах</span>, <span className={styles.redText}>стойки для штанг</span>, <span className={styles.redText}>гантели и комплектующие для оснащения тренажерных залов</span>. Наши тренажеры устанавливаются в спортивных центрах, коммерческих фитнес-клубах и государственных спортивных учреждениях.</p>

                            <p>Беговые дорожки в Ташкенте и кардио оборудование Отдельное направление компании — <span className={styles.orangeText}>беговые дорожки в Ташкенте</span> и другое кардио оборудование для тренажерных залов. Мы предлагаем профессиональные беговые дорожки, велотренажеры и эллиптические тренажеры, которые подходят для интенсивных тренировок в фитнес-клубах. Кардио оборудование используется для развития выносливости, снижения веса и поддержания физической формы, поэтому оно является обязательной частью любого современного тренажерного зала.</p>

                            <p>Оборудование для тренажерных залов Компания ALPHA SPORT занимается комплексным оснащением фитнес-клубов и тренажерных залов. Мы помогаем подобрать оборудование для силовой зоны, кардио зоны и функционального тренинга. У нас можно купить <strong>тренажеры в Ташкенте и по всему Узбекистану</strong> для коммерческих фитнес-клубов, спортивных комплексов и домашних тренировок. Благодаря собственному производству мы контролируем качество на каждом этапе и предлагаем надежные тренажеры по доступной цене.</p>
                        </div>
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