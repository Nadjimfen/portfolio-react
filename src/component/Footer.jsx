import React from "react";
import { motion, useReducedMotion } from "motion/react";
import "./Footer.css";
import { useLanguage } from "./LanguageContext";

function Footer() {
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <motion.footer
      className="footer"
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduceMotion ? 0 : 0.45 }}
    >
      <p>&copy; 2025 {t.footer}</p>
    </motion.footer>
  );
}

export default Footer;