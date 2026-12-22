import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../component/LanguageContext";

function Contact() {
  const form = useRef();
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const sendEmail = (e) => {
    e.preventDefault();

    
    const username = form.current.user_name.value;

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          alert(`${t.contact.sent} : ${username}`);
          console.log(`Message envoyé par : ${username}`);
          console.log(result.text);
          form.current.reset();
        },
        (error) => {
          alert(t.contact.error);
          console.log(error.text);
        }
      );
  };

  const resetForm = () => {
    form.current.reset();
  };

  return (
    <motion.div
      className="contact"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
    >
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        {t.contact.title}
      </motion.h1>
      <motion.div
        className="contact-value"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        {t.contact.value}
      </motion.div>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.08 }}
      >
        {t.contact.intro}
      </motion.p>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="contact-form"
      >
        <input
          type="text"
          name="user_name"
          placeholder={t.contact.name}
          required
          aria-label={t.contact.name}
        />
        <input
          type="email"
          name="user_email"
          placeholder={t.contact.email}
          required
          aria-label={t.contact.email}
        />
        <textarea
          name="message"
          placeholder={t.contact.message}
          required
          aria-label={t.contact.message}
        ></textarea>
        <motion.button
          type="submit"
          className="contact-submit"
          whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          {t.contact.send}
        </motion.button>
        <motion.button
          type="button"
          className="contact-reset"
          onClick={resetForm}
          whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          {t.contact.reset}
        </motion.button>
      </form>

      <div className="contact-links">
        <motion.a
          href="mailto:nadjimfennouch24@gmail.com"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        >
          <FaEnvelope /> Email
        </motion.a>
        <motion.a
          href="https://www.linkedin.com/in/nadjim-fennouch-98731529b/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        >
          <FaLinkedin /> LinkedIn
        </motion.a>
        <motion.a
          href="https://github.com/Nadjimfen"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        >
          <FaGithub /> GitHub
        </motion.a>
      </div>
    </motion.div>
  );
}

export default Contact;
