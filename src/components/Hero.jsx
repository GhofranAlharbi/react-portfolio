import { useEffect, useState } from "react";

function Hero() {
  const fullName = "Ghofran";
  const [typedName, setTypedName] = useState("");

  useEffect(() => {
    setTypedName(""); // يبدأ من جديد عند تحميل الصفحة
    let i = 0;

    const timer = setInterval(() => {
      i += 1;
      setTypedName(fullName.slice(0, i));
      if (i >= fullName.length) clearInterval(timer);
    }, 120);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <p className="hero-badge">Cooperative Training Student(wadimakkah)</p>

      <h1 className="hero-title">
        Hello, I’m <span className="accent">{typedName}</span>
        <span className="cursor">|</span> 👋
      </h1>

      <p className="hero-subtitle">
        Computer Science co-op student focused on frontend development.
      </p>

      <div className="hero-skills">
        <span className="skill">React</span>
        <span className="skill">JavaScript</span>
        <span className="skill">HTML</span>
        <span className="skill">CSS</span>
      </div>

      <div className="hero-actions">
        <a className="btn primary" href="#projects">View Projects</a>
        <a className="btn" href="#contact">Contact Me</a>
        <a className="btn" href="/Ghofran_CV.pdf" download>Download CV</a>
      </div>
    </section>
  );
}

export default Hero;

