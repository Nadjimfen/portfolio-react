
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../component/LanguageContext";
function About() {
    const reduceMotion = useReducedMotion();
    const { t } = useLanguage();

    return (
        <motion.main
            className="about"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
            <motion.h1 
                initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.08 }}
            >
                {t.about.title}
            </motion.h1>
            <motion.p 
                className="about-intro"
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.16 }}
            >
                {t.about.intro}
            </motion.p>
            <div className="about-content">
                <motion.img
                    src="/Myphoto.jpg"
                    alt={t.about.portrait}
                    className="about-image"
                    loading="eager"
                    decoding="async"
                    initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.2 }}
                />
                <motion.section
                    className="about-text"
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.24 }}
                >
                    <h2>{t.about.journey}</h2>
                    <p>{t.about.journeyText}</p>
                    <h2>{t.about.skills}</h2>
                    <motion.ul 
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0, y: 10 },
                            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } }
                        }}
                    >
                        <motion.li>{t.about.frontend}</motion.li>
                        <motion.li>{t.about.backend}</motion.li>
                        <motion.li>{t.about.java}</motion.li>
                        <motion.li>{t.about.cicd}</motion.li>
                    </motion.ul>
                    <h2>{t.about.goal}</h2>
                    <p>{t.about.goalText}</p>
                    <motion.p className="about-cta">
                        {t.about.cta}
                    </motion.p>
                    <motion.a
                        href={`${process.env.PUBLIC_URL}/CV_2026-12-25_Nadjim_Fennouch.pdf`}
                        download="CV_2026-12-25_Nadjim_Fennouch.pdf"
                        className="about-cv"
                        whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    >
                        {t.about.cvButton}
                    </motion.a>
                </motion.section>
            </div>
        </motion.main>
    );
}

export default About;
