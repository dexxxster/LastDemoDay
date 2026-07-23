'use client';

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import { POPULAR_PRODUCTS } from "./productsData";

export default function Home() {

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 4;
  const maxIndex = Math.max(0, POPULAR_PRODUCTS.length - itemsToShow);
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const nextGallerySlide = () => {
    setActiveSlide((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  const prevGallerySlide = () => {
    setActiveSlide((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const cardsData = [
    {
      id: 1,
      title: 'Беговые дорожки и кардио тренажеры в Ташкенте',
      description: 'Беговые дорожки, эллипсоиды и кардио тренажеры для тренажерных залов.',
      image: 'https://static.tildacdn.one/tild3635-6233-4433-a162-396435623432/begovaya-dorojka-tas.webp'
    },

    {
      id: 2,
      title: 'Силовые скамьи и стойки для тренажеров в Ташкенте',
      description: 'Скамьи для жима лежа и стойка для силовых тренировок.',
      image: 'https://static.tildacdn.one/tild3539-3262-4635-a138-326236333362/trenajery-v-tashkene.webp'
    },

    {
      id: 3,
      title: 'Грузоблочные тренажеры в Ташкенте',
      description: 'Блочные тренажеры для силовых тренировок.',
      image: 'https://static.tildacdn.one/tild3762-3564-4865-b863-653637663633/gruzublochnie-trenaj.webp'
    },

    {
      id: 4,
      title: 'Тренажеры на свободных весах в Ташкенте',
      description: 'Тренажеры в Ташкенте на свободных весах для фитнесс центров и тренажерных залов.',
      image: 'https://static.tildacdn.one/tild6165-6566-4733-b965-616263323636/trenajery-na-svobony.webp'
    },

    {
      id: 5,
      title: 'Стойки и подставки для тренажеров в Ташкенте',
      description: 'Стойки для штанг, дисков и гантелей.',
      image: 'https://static.tildacdn.one/tild3834-6637-4039-a233-653436316364/stoyki-dly-ganteley-.webp'
    },

    {
      id: 6,
      title: 'Комплектующие для тренажеров в Ташкенте',
      description: 'Гантели, грифвы и диски для силовых тренировок.',
      image: 'https://static.tildacdn.one/tild3166-6432-4466-b463-326162383363/trenajery-tashkent-p.webp'
    },

    {
      id: 7,
      title: 'Кроссфит станции в Ташкенте',
      description: 'Многофункциональные станции для функционального тренинга.',
      image: 'https://static.tildacdn.one/tild3939-6336-4333-b161-616266373363/crossfit-stansiya-ta.webp'
    },

    {
      id: 8,
      title: 'Функциональное оборудование для тренировок в Ташкенте',
      description: 'Резиновое покрытие, тренировочные канаты и оборудование.',
      image: 'https://i.ibb.co/P7X6M0v/wmremove-transformed.jpg'
    },
  ];

  const EQUIPPED_GYMS = [
    {
      id: 1,
      name: 'FitCity',
      subtitle: 'Современный тренажерный зал с оборудованием Alpha Sport.',
      image: 'https://optim.tildacdn.one/tild3239-6637-4361-a465-326133343162/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/fitcity.uz/'
    },
    {
      id: 2,
      name: 'ALPHA SPORT SERGELY GYM',
      subtitle: 'Фитнес центр в Ташкенте с тренажерами Alpha Sport.',
      image: 'https://optim.tildacdn.one/tild3031-6161-4233-a330-626137346136/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/alpha_sport_sergeli_gym/'
    },
    {
      id: 3,
      name: 'ALPHA SPORT SAMARKAND',
      subtitle: 'Оснащение тренажерного зала силовыми тренажерами Alpha Sport.',
      image: 'https://optim.tildacdn.one/tild6332-6461-4932-a236-653434383630/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/alpha_sport_gym_samarkand/'
    },
    {
      id: 4,
      name: 'ALPHA SPORT URGENCH',
      subtitle: 'Профессиональные тренажеры Alpha Sport в фитнес клубе.',
      image: 'https://optim.tildacdn.one/tild3063-3839-4562-b431-666263353337/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/alphasport_urgench/'
    },
    {
      id: 5,
      name: 'BLACK GYM',
      subtitle: 'Фитнес клуб оснащенный силовыми тренажерами Alpha Sport.',
      image: 'https://optim.tildacdn.one/tild6666-6334-4739-b863-383731663161/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/black_gym.uz/'
    },
    {
      id: 6,
      name: 'PREMIER CLUB',
      subtitle: 'Оборудование тренажерного зала Alpha Sport в Ташкенте.',
      image: 'https://optim.tildacdn.one/tild3036-3265-4439-a236-623863373731/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/premierfc_uz/'
    },
    {
      id: 7,
      name: 'ALPHA SPORT ISTARAVSHAN',
      subtitle: 'Тренажерный зал в Ташкенте с профессиональными тренажерами Alpha Sport.',
      image: 'https://optim.tildacdn.one/tild3430-3739-4433-b863-313139363835/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/alphasport_istaravshan/'
    },
    {
      id: 8,
      name: 'AIR GYM',
      subtitle: 'Комплекс силовых тренажеров Alpha Sport в тренажерном зале.',
      image: 'https://optim.tildacdn.one/tild6662-3335-4361-a663-313435653964/-/resize/192x/-/format/webp/image.png.webp',
      insta: 'https://www.instagram.com/air_gym_fitness/'
    },
  ];

  const BUSINESS_SOLUTIONS = [
    { id: 1, title: 'Фитнес клубы', image: 'https://img.freepik.com/premium-photo/gym-fitness-club-with-yellow-black-design_258219-321.jpg' },
    { id: 2, title: 'Тренажеры для отелей в Ташкенте', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzkslLbCsJl4rRtUzc3qFsWjoP8S0IEhG10F3-MAAhQdrZVpDPMGPPfBTB&s=10' },
    { id: 3, title: 'Тренажеры для фитнес-центров в Ташкенте', image: 'https://i.pinimg.com/originals/b4/bb/c9/b4bbc9cf8d3ad0dcd68be9451efa1fc0.jpg' },
    { id: 4, title: 'Школы и Университеты', image: 'https://avatars.mds.yandex.net/get-altay/14105192/2a00000194926cd590f1d24e8d9f1fb17517/orig' },
    { id: 5, title: 'Корпоротивный фитнес', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz8oFqgVpu3Eo1tqnlhTT5Pxd48dr761c9mYosveG3nS9xW0QAK6a0u3H9&s=10' },
    { id: 6, title: 'Спортивные клубы', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0xKX8Sut5CYVE5Vq77reprFz_iW2HbwsnZAfwCnFkU0aE0mdG3WLSORg&s=10' },
  ];

  const YOUTUBE_VIDEOS = [
    {
      id: 1,
      videoId: 'mDYl0FzHAXg'
    },
    {
      id: 2,
      videoId: 'bvBolcNOk4Y'
    },
  ];

  const GALLERY_IMAGES = [
    'https://optim.tildacdn.one/tild3439-3364-4230-b038-626133353633/-/format/webp/image.png.webp',
    'https://optim.tildacdn.one/tild6339-3532-4165-b835-346565353732/-/format/webp/image.png.webp',
    'https://optim.tildacdn.one/tild3037-3962-4437-a463-626366303563/-/format/webp/image.png.webp',
    'https://optim.tildacdn.one/tild3931-3266-4739-b738-623835393563/-/format/webp/image.png.webp',
    'https://optim.tildacdn.one/tild3134-3330-4364-b638-663132623436/-/format/webp/image.png.webp'
  ];

  const BENEFITS_DATA = [
    {
      id: 1,
      title: 'Гарантийное и послегарантийное обслуживание',
      text: 'Мы обеспечиваем профессиональное сервисное обслуживание тренажеров для фитнес-клубов и тренажерных залов. Наша сервисная служба выполняет диагностику, ремонт и техническое обслуживание оборудования в гарантийный и послегарантийный период. Это помогает поддерживать тренажеры в идеальном состоянии и продлить срок их эксплуатации.'
    },
    {
      id: 2,
      title: 'Проектирование тренажерного зала',
      text: '3D-проект тренажерного зала. Мы разработаем проект тренажерного зала и покажем, как будет выглядеть пространство в 3D. Специалисты подберут силовые тренажеры, кардио оборудование и беговые дорожки, а также правильно распределят зоны для комфортных и эффективных тренировок.'
    },
    {
      id: 3,
      title: 'Гарантия на тренажеры',
      text: 'Гарантия на произведенную продукцию. Мы предоставляем гарантию на все тренажеры нашего производства. Оборудование изготавливается из качественных материалов и рассчитано на интенсивную эксплуатацию в фитнес-клубах, спортивных центрах и тренажерных залах.'
    }
  ];
  return (
    <>
      <main className={styles.hero}>
        <div className={styles.overplay}></div>

        <div className={styles.content}>
          <h1 className={styles.title}>Тренажеры в Ташкенте — производство тренажеров в Узбекистане</h1>

          <p className={styles.subtitle}>Производство и продажа тренажеров в Ташкенте для фитнес-клубов и тренажерных залов, купить тренажеры в Ташкенте</p>

          <Link href='/cart' className={styles.btn}>Посмотреть каталог</Link>
        </div>
      </main>

      <div className={styles.catalog}>
        <div className={styles.catalogHeader}>
          <span className={styles.categoryLabel}>Профессиональные тренажеры для тренажерных залов и фитнес клубов в Ташкенте.</span>

          <h2 className={styles.catalogTitle}>КАТАЛОГ ТРЕНАЖЕРОВ В ТАШКЕНТЕ ALPHA SPORT</h2>

          <p className={styles.catalogSubtitle}>Общий ассортимент производимого и привезенного оборудования</p>
        </div>

        <div className={styles.grid}>
          {cardsData.map((card) => (
            <div key={card.id} className={styles.card}>
              <div className={styles.cardImageContainer}>
                <img src={card.image} alt={card.title} className={styles.cardImage} />
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitles}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.description}</p>
                <Link href='/cart' className={styles.cardBtn}>
                  КАТАЛОГ
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.aboutSection}>
        <div className={styles.aboutOverplay}></div>

        <div className={styles.aboutContent}>
          <h2 className={styles.aboutTitle}>Профессиональные тренажеры в Ташкенте — производство тренажеров в Узбекистане</h2>

          <p className={styles.aboutLead}>Компания <strong>ALPHA SPORT TECHNOLOGY</strong> занимается производством и продажей профессиональных тренажеров в Ташкенте. Мы поставляем оборудование для тренажерных залов, фитнес-центров и спортивных комплексов по всему Узбекистану.</p>

          <p className={styles.aboutText}>Наши тренажеры разрабатываются с учетом высоких коммерческих нагрузок, поэтому они подходят для профессионального использования в фитнес-клубах, спортивных центрах и государственных учреждениях.</p>
        </div>
      </div>

      <div className={styles.popularSection}>
        <div className={styles.popularHeader}>
          <h2 className={styles.popularTitle}>ПОПУЛЯРНЫЕ ТРЕНАЖЕРЫ В ТАШКЕНТЕ ОТ ПРОИЗВОДИТЕЛЕЙ</h2>
          <p className={styles.popularSubtitle}>Тренажеры в Ташкенте для коммерции, офиса и фитнесс центров которые пользуються популярностью у наших клиентов</p>

          <div className={styles.sliderControls}>
            <button
              onClick={prevSlide}
              className={`${styles.arrowBtn} ${currentIndex === 0 ? styles.disabled : ''}`}
              disabled={currentIndex === 0}
            >
              &larr;
            </button>

            <button
              onClick={nextSlide}
              className={`${styles.arrowBtn} ${currentIndex === maxIndex ? styles.disabled : ''}`}
              disabled={currentIndex === maxIndex}
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className={styles.sliderViewport}>
          <div className={styles.sliderTrack} style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}>
            {POPULAR_PRODUCTS.map((product) => (
              <div key={product.id} className={styles.productCardSlide}>
                <div className={styles.productImageWrapper}>
                  <img src={product.image} alt={product.title} className={styles.productImage} />
                </div>

                <div className={styles.productInfo}>
                  <h3 className={styles.productTitle}>{product.title}</h3>
                  <p className={styles.productDescription}>{product.description}</p>
                  <span className={styles.productPrice}>{product.price}</span>

                  <Link href={`/products/${product.id}`} className={styles.productBtn}>
                    ПОДРОБНЕЕ
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.gymsSection}>
        <h2 className={styles.gymsTitle}>Оснащенные нами тренажерные залы</h2>
        <p className={styles.gymsSubtitle}>Тренажерные залы которые выбрали ALPHA SPORT TECHNOLOGY</p>

        <div className={styles.gymsGrid}>
          {EQUIPPED_GYMS.map((gym) => (
            <div key={gym.id} className={styles.gymCard}>
              <a
                href={gym.insta}
                target="_blank"
                rel="noopener noreferre"
                className={styles.gymImageLink}
              >
                <img
                  src={gym.image}
                  alt={gym.name}
                  className={styles.gymImage}
                />
              </a>

              <div className={styles.gymContent}>
                <p className={styles.gymDescription}>
                  <strong>{gym.name}</strong> {gym.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.businessSection}>
        <div className={styles.divider}></div>

        <h2 className={styles.businessTitle}>Решения для бизнесса</h2>
        <p className={styles.businessSubtitle}>ALPHA SPORT TECHNOLOGY - Ваш проводник в мир фитнесс индустрии</p>

        <div className={styles.businessGrid}>
          {BUSINESS_SOLUTIONS.map((item) => (
            <div
              key={item.id}
              className={`${styles.businessCard} ${styles[`cardGrid${item.id}`]}`}
            >
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} className={styles.cardImage} />
              </div>

              <div className={styles.cardOverlay}>
                <h3 className={styles.cardTitled}>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.youtubeSection}>
        <div className={styles.divider}></div>

        <h2 className={styles.youtubeTitle}>НАШ ЮТУБ КАНАЛ</h2>

        <div className={styles.youtubeGrid}>
          {YOUTUBE_VIDEOS.map((video) => (
            <div key={video.id} className={styles.videoCard}>
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={styles.videoIframe}
              ></iframe>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.gallerySection}>
        <div className={styles.divider}></div>

        <h2 className={styles.galleryTitle}>ГАЛЕРЕЯ 3D ПРОЕКТОВ</h2>

        <div className={styles.gallerySliderWrapper}>
          <button onClick={prevGallerySlide} className={`${styles.galleryArrow} ${styles.galleryPrev}`}>
            &larr;
          </button>

          <div className={styles.mainImageFrame}>
            <img
              src={GALLERY_IMAGES[activeSlide]}
              alt={`3D проект ${activeSlide + 1}`}
              className={styles.mainImage}
            />
          </div>

          <button onClick={nextGallerySlide} className={`${styles.galleryArrow} ${styles.galleryNext}`}>
            &rarr;
          </button>
        </div>

        <div className={styles.thumbnailsList}>
          {GALLERY_IMAGES.map((imagePath, index) => (
            <div
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`${styles.thumbnailItem} ${index === activeSlide ? styles.activeThumbnail : ''}`}
            >
              <img
                src={imagePath}
                alt={`Миниатюра ${index + 1}`}
                className={styles.thumbnailImg}
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.benefitsSection}>
        <div className={styles.divider}></div>

        <div className={styles.benefitsHeader}>
          <h2 className={styles.benefitsTitle}>Почему выбирают тренажеры ALPHA SPORT TECHNOLOGY</h2>

          <p className={styles.benefitsSubtitle}>Производство тренажеров, проектирование тренажерных залов и сервисное обслуживание оборудования в Ташкенте и по всему Узбекистану.</p>
        </div>

        <div className={styles.benefitsGrid}>
          {BENEFITS_DATA.map((item) => (
            <div key={item.id} className={styles.benefitCard}>
              <div className={item.id === 2 ? `${styles.cardNumber} ${styles.centerCardNumber}` : styles.cardNumber}>
                {item.id}
              </div>

              <h3 className={styles.cardTitle}>{item.title}</h3>

              <p className={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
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

      <div className={styles.productionSection}>
        <div className={styles.productionContainer}>
          <h2 className={styles.productionTitle}>Производство и продажа тренажеров в Ташкенте</h2>

          <h3 className={styles.productionSubtitle}>ALPHA SPORT TECHNOLOGY</h3>

          <div className={styles.productionContent}>
            <p>Компания ALPHA SPORT TECHNOLOGY успешно производит и поставляет тренажерное оборудование в Ташкенте. Наши тренажеры пользуются популярностью в Узбекистане и за его пределами. Невысокая стоимость делает их доступными для фитнес-центров и домашних тренировок. Наши специалисты предоставляют профессиональное обслуживание и консультации клиентам.</p>
            
            <h4 className={styles.productionSubheading}>Что мы производим и привозим?</h4>

            <p>Грузоблочные тренажеры, Кардио тренажеры, Тренажеры на свободных весах, стойки для спорт залов, гантели, диски, все это вы можете найти на сайте производителей тренажеров в Узбекистане и стран ближнего зарубежья</p>
          </div>
        </div>
      </div>
    </>
  );
}
