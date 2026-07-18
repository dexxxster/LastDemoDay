import { POPULAR_PRODUCTS } from "@/app/productsData";
import styles from './page.module.css';
import Link from "next/link";

async function getSingleProduct(id) {
    const product = POPULAR_PRODUCTS.find((p) => String(p.id) === String(id));

    if (!product) {
        throw new Error('Товар не найден');
    }

    return product;
}

export default async function ProductDetailPage({ params }) {
    const resolveParams = await params;
    const id = resolveParams.id;
    const product = await getSingleProduct(id);

    return (
        <div className={styles.container}>
            <div className={styles.topBar}>
                <Link href='/catalog' className={styles.backBtn}>&larr; Подробнее</Link>
                <Link href='/' className={styles.closeBtn}>&#10005;</Link>
            </div>

            <div className={styles.wrapper}>
                <div className={styles.imageBlock}>
                    <img className={styles.img} src={product.image} alt={product.title} />
                </div>

                <div className={styles.infoBlock}>
                    <h1 className={styles.title}>{product.title}</h1>
                    <p className={styles.price}>{product.price}</p>
                    <p className={styles.description}>{product.detailedDescription}</p>
                </div>
            </div>
        </div>
    )
}