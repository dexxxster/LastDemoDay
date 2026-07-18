'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import styles from './page.module.css';

const Contact = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            username: "",
            phone: "",
        }
    });

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        alert(`Спасибо за заявку, ${ data.username }! Наш менеджер свяжется с вами по номеру + 998 ${ data.phone } в ближайшее время.`);

        reset();
    };

    return (
        <>
            <main className={styles.hero}>
                <div className={styles.overplay}></div>

                <div className={styles.content}>
                    <h1 className={styles.title}>Контакты для связи</h1>
                    <p className={styles.subtitle}>Здесь вы можете заполнить форму обратной связи и наш менеджер свяжется с вами в ближайшее время</p>
                </div>
            </main>

            <section className={styles.formSection}>
                <div className={styles.formContainer}>
                    <h2 className={styles.formTitle}>ОСТАВЬТЕ ЗАЯВКУ</h2>
                    <p className={styles.formSubtitle}>Наш менеджер свяжется с вами в ближайшее время</p>

                    <form onSubmit={handleSubmit(onSubmit)} className={styles.contactForm}>
                        <div className={styles.inputWrapper}>
                            <input
                                type="text"
                                placeholder="Фамилия Имя"
                                {...register("username", {
                                    required: "Пожалуйста, введите Фамилию и Имя"
                                })}
                                className={`${styles.inputField} ${errors.username ? styles.errorBorder : ""}`}
                            />
                            {errors.username && <p className={styles.errorMsg}>{errors.username.message}</p>}
                        </div>

                        <div className={styles.inputWrapper}>
                            <div className={styles.phoneContainer}>
                                <div className={styles.phonePrefixContainer}>
                                    <span className={styles.flag}>🇺🇿</span>
                                    <span className={styles.arrow}>▼</span>
                                    <span className={styles.prefix}>+998</span>
                                </div>
                                <input
                                    type="tel"
                                    placeholder="00-000-0000"
                                    {...register("phone", {
                                        required: "Номер телефона обязателен",
                                        minLengh: 9, 
                                        pattern: {
                                            value: /^\d{9}$/,
                                            message: "Номер телефона должен состоять ровно из 9 цифр"
                                        }
                                    })}
                                    className={`${styles.inputField} ${styles.phoneInput} ${errors.phone ? styles.errorBorder : ""}`}
                                />
                            </div>
                            {errors.phone && <p className={styles.errorMsg}>{errors.phone.message}</p>}
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? "Отправка..." : "Отправить"}
                        </button>
                    </form>

                    <p className={styles.policyText}>Политика обработки персональных данных</p>
                </div>
            </section>
        </>
    );
};

export default Contact;