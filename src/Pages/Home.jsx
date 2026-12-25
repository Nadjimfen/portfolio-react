import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { staggerContainerVariants } from "../component/MotionPresets";
import { useLanguage } from "../component/LanguageContext";

function Home() {
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <main className="home">
      <section className="home-hero">
        <motion.div
          className="home-copy"
          variants={staggerContainerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.h1 variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.6 } } }}>
            {t.home.title}<br />
            {t.home.title2}<br />
            {t.home.title3}
          </motion.h1>
          <motion.p
            className="home-intro"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45 } } }}
          >
            {t.home.intro}
          </motion.p>
          <motion.div
            className="home-actions"
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.4 } } }}
          >
            <motion.button
              type="button"
              onClick={() => navigate("/projects")}
              className="btn home-primary"
              whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            >
              {t.home.projectsButton}
            </motion.button>
            <motion.a
              href={`${process.env.PUBLIC_URL}/CV_2026-12-25_Nadjim_Fennouch.pdf`}
              download="CV_2026-12-25_Nadjim_Fennouch.pdf"
              className="btn home-cv"
              whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            >
              {t.home.cvButton}
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="profile-code"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.12 }}
        >
          <div className="code-toolbar" aria-hidden="true"></div>
          <pre><code><span className="code-muted">const</span> profil = {"{"}{`\n`}
  nom: <span className="code-string">"Fennouch Nadjim"</span>,{`\n`}
  role: <span className="code-string">"Full-stack"</span>,{`\n`}
  stack: [<span className="code-string">"Laravel"</span>, <span className="code-string">"React"</span>],{`\n`}
  langues: [<span className="code-string">"PHP"</span>, <span className="code-string">"JavaScript"</span>],{`\n`}
  disponible: <span className="code-keyword">true</span>{`\n`}
{"}"};</code></pre>
        </motion.div>
      </section>

      <motion.section
        className="home-project-preview"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
      >
        <h2>{t.home.projectsTitle}</h2>
        <button type="button" className="home-project-row" onClick={() => navigate("/projects")}>
          <span>
            <strong>{t.home.vehicleTitle}</strong>
            <small>{t.home.vehicleDesc}</small>
          </span>
          <span className="row-arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" className="home-project-row" onClick={() => navigate("/projects")}>
          <span>
            <strong>{t.home.medicalTitle}</strong>
            <small>{t.home.medicalDesc}</small>
          </span>
          <span className="row-arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" className="home-project-row" onClick={() => navigate("/experience")}>
          <span>
            <strong>{t.home.schoolTitle}</strong>
            <small>{t.home.schoolDesc}</small>
          </span>
          <span className="row-arrow" aria-hidden="true">→</span>
        </button>
      </motion.section>

      <motion.section
        className="skills-preview"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
      >
        <div>
          <h2>{t.home.frontend}</h2>
          <p>{t.home.frontendDesc}</p>
        </div>
        <div>
          <h2>{t.home.backend}</h2>
          <p>{t.home.backendDesc}</p>
        </div>
        <div>
          <h2>{t.home.tools}</h2>
          <p>{t.home.toolsDesc}</p>
        </div>
      </motion.section>

      <motion.section
        className="home-cta"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        <div>
          <h2>{t.home.ctaTitle}</h2>
          <p>{t.home.ctaText}</p>
        </div>
        <button type="button" onClick={() => navigate("/contact")} className="home-cta-link">
          {t.home.ctaButton} →
        </button>
      </motion.section>
    </main>
  );
}

export default Home;
