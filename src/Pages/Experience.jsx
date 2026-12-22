import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import "./Experience.css";
import { useLanguage } from "../component/LanguageContext";

function Experience() {
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const modules = t.experience.modules;

  return (
    <motion.main
      className="experience"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
    >
      <motion.div
        className="experience-hero"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.08 }}
      >
        <span className="experience-status">{t.experience.status}</span>
        <h1>{t.experience.title}</h1>
        <p>
          {t.experience.intro}
        </p>
      </motion.div>

      <div className="experience-layout">
        <motion.section
          className="experience-card experience-overview"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <span className="experience-label">{t.experience.mission}</span>
          <h2>{t.experience.overviewTitle}</h2>
          <p>
            {t.experience.overviewText}
          </p>

          <div className="experience-tags" aria-label={t.experience.technologies}>
            <span>PHP</span>
            <span>JavaScript</span>
            <span>HTML / CSS</span>
            <span>SQL Postgres</span>
          </div>
        </motion.section>

        <motion.section
          className="experience-card experience-modules"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.08 }}
        >
          <span className="experience-label">{t.experience.features}</span>
          <h2>{t.experience.modulesTitle}</h2>
          <ul>
            {modules.map((module) => (
              <motion.li
                key={module}
                whileHover={reduceMotion ? undefined : { x: 4 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                {module}
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>

      <motion.aside
        className="experience-confidential"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        <div>
          <span className="confidential-icon" aria-hidden="true">◆</span>
          <h2>{t.experience.confidentialTitle}</h2>
        </div>
        <p>
          {t.experience.confidentialText}
        </p>
      </motion.aside>

      <motion.div
        className="experience-cta"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        <h2>{t.experience.ctaTitle}</h2>
        <p>{t.experience.ctaText}</p>
        <Link to="/contact" className="experience-cta-button">
          {t.experience.ctaButton}
        </Link>
      </motion.div>
    </motion.main>
  );
}

export default Experience;
