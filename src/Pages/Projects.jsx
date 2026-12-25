import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../component/LanguageContext";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedProject) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setSelectedScreenshot(null);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  const projects = [
    {
      id: 1,
      img: "/projet_location/Page accueil.png",
      title: t.projects.vehicleTitle,
      desc: t.projects.vehicleDesc,
      screenshots: [
        "/projet_location/Page accueil.png",
        "/projet_location/AUTO DISPO.png",
        "/projet_location/AUTO OCCUPER.png",
        "/projet_location/AUTO RESERVE.png",
        "/projet_location/lux vehicule.png",
        "/projet_location/AJOUT VEHICULE.png",
        "/projet_location/MODIFIER ET SUPPRI;ER VEHICULE.png",
        "/projet_location/MODIFIER FORMULAIRE.png",
        "/projet_location/CLIENTS LISTE.png",
        "/projet_location/Capture d’écran 2022-06-08 171351.png",
        "/projet_location/Capture d’écran 2022-06-09 143903.png",
        "/projet_location/PAGE CONNEXION.png",
        "/projet_location/PAGE INSCRIPTION.png",
        "/projet_location/ADMIN CONNEXION.png"
      ]
    },
    {
      id: 2,
      img: "/Cab.jpg",
      title: t.projects.medicalTitle,
      desc: t.projects.medicalDesc,
      screenshots: [
        "/projet_laravel/Capture d’écran 2024-06-20 113740.png",
        "/projet_laravel/Capture d’écran 2024-06-20 113853.png",
        "/projet_laravel/Capture d’écran 2024-06-20 113945.png",
        "/projet_laravel/Capture d’écran 2024-06-20 114129.png",
        "/projet_laravel/Capture d’écran 2024-06-20 114241.png",
        "/projet_laravel/Capture d’écran 2024-06-20 114454.png",
        "/projet_laravel/Capture d’écran 2024-06-20 114713.png",
        "/projet_laravel/Capture d’écran 2024-06-20 115004.png",
        "/projet_laravel/ajrdv.png",
        "/projet_laravel/Capture d’écran 2024-06-20 115105.png",
        "/projet_laravel/Capture d’écran 2024-06-20 115706.png",
        "/projet_laravel/Capture d’écran 2024-06-29 131800.png",
        "/projet_laravel/faycel_mb.png",
        "/projet_laravel/Capture d’écran 2024-06-20 114358.png"
      ]
    },
    {
      id: 3,
      img: "/stillife.jpg",
      title: t.projects.schoolTitle,
      desc: t.projects.schoolDesc,
      confidential: true,
      screenshots: []
    },
    {
      id: 4,
      img: "/projet_mychop/MyChop Accueil.png",
      title: t.projects.mychopTitle,
      desc: t.projects.mychopDesc,
      liveUrl: "https://node-magvent-38cx.vercel.app/",
      screenshots: [
        "/projet_mychop/MyChop Accueil.png"
      ]
    }
  ];

  return (
    <motion.div
      className="projects"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
    >
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        {t.projects.title}
      </motion.h1>
      <p className="projects-intro">
        {t.projects.intro}
      </p>

      <div className="projects-list">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-card"
            role="button"
            tabIndex={0}
            aria-label={`${t.projects.open} ${project.title}`}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
            whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
            whileTap={reduceMotion ? undefined : { scale: 0.99 }}
            onClick={() => {
              if (project.confidential) {
                navigate("/experience");
                return;
              }
              setSelectedProject(project);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (project.confidential) {
                  navigate("/experience");
                  return;
                }
                setSelectedProject(project);
              }
            }}
          >
            <div className="project-image-wrap">
              <motion.img
                src={project.img}
                alt=""
                className="project-image"
                whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
              />
            </div>
            <motion.h2>
              {project.title}
            </motion.h2>
            <motion.p>
              {project.desc}
            </motion.p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="project-live-link"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.stopPropagation()}
              >
                {t.projects.mychopVisit}
              </a>
            )}
            {project.confidential && (
              <motion.div className="confidential-project-badge">
                <span>{t.projects.confidential}</span>
                <small>{t.projects.confidentialDesc}</small>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="projects-cta"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        <h2>{t.projects.ctaTitle}</h2>
        <p>{t.projects.ctaText}</p>
        <a href="/contact" className="projects-cta-button">{t.projects.ctaButton}</a>
      </motion.div>

      {/* Modal des captures d'écran */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              zIndex: 1000
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Bouton de fermeture */}
            <button
              type="button"
              aria-label={t.projects.close}
              className="modal-close"
              onClick={() => {
                setSelectedProject(null);
                setSelectedScreenshot(null);
              }}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "2rem",
                cursor: "pointer"
              }}
            >
              &times;
            </button>

            {/* Galerie des captures */}
            <div
              className="modal-gallery"
              style={{
                scrollbarWidth: "thin"
              }}
            >
              {selectedProject.screenshots.map((screenshot, i) => (
                <motion.button
                  key={i}
                  type="button"
                  className="modal-thumbnail"
                  aria-label={`${t.projects.capture} ${i + 1}`}
                  onClick={() => setSelectedScreenshot(screenshot)}
                  style={{
                    cursor: "pointer",
                    border: selectedScreenshot === screenshot ? "3px solid #ff9800" : "3px solid transparent",
                    background: "transparent",
                    padding: 0,
                    borderRadius: "10px",
                    flex: "0 0 300px"
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : i * 0.05 }}
                >
                  <img
                    src={screenshot}
                    alt={`Capture ${i + 1}`}
                  />
                </motion.button>
              ))}
            </div>

            {/* Affichage de la capture sélectionnée en grand */}
            {selectedScreenshot && (
              <motion.img
                src={selectedScreenshot}
                alt="Capture en grand"
                className="modal-selected-image"
                initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.35 }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Projects;
