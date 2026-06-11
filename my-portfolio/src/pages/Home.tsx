import "../style/home.css";

export function Home() {

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="intro-block">
          <h1 className="home-title">
            <span className="name-line name-line-1">David Alexandre</span>
            <span className="name-line name-line-2">Hebert Aguilar</span>
          </h1>

          <p className="home-subtitle">
            Computer Science graduate with experience in full-stack development, data pipelines, and an interest in automation.
          </p>

          <div className="home-links">
            <a href="https://github.com/dhebert612" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/david-hebert-377590383/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:davidalexandre612@gmail.com">Email</a>
          </div>
          <div>
            <a href="../static/David_Hebert_CV_EN.pdf" download className="download-resume-button">
              Download Resume
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
