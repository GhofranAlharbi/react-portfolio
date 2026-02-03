function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact</h2>

      <p className="contact-text">
        Feel free to reach out to me for collaboration, questions, or opportunities.
      </p>

      <div className="contact-links">
        <a href="mailto:ghufranalharbi5@gmail.com" className="contact-item">
          Email
        </a>

        <a
          href="https://github.com/GhofranAlharbi"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          GitHub
        </a>

        <a
  href="https://www.linkedin.com/in/ghofran-alharbi-96386b305"
  target="_blank"
  rel="noreferrer"
  className="contact-item"
>
  LinkedIn
</a>

      </div>
    </section>
  );
}

export default Contact;
