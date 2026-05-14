import "./App.css";

const DEMO_LINK = "http://localhost:5173/";
const GITHUB_LINK = "https://github.com/berkehansaygin/Justitay.git";

function App() {
  return (
    <div className="site">
      <nav className="navbar">
        <div className="brand">
          <img src="/logo.png" alt="Justitay Logo" className="logo" />
          <div>
            <h1>Justitay</h1>
            <p>Powered by AI. Inspired by Justice.</p>
          </div>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#architecture">Architecture</a>
          <a href="#documentation">Documentation</a>
          <a href="#team">Team</a>
          <a href="#supervisor">Supervisor & Juries</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-ornament ornament-one"></div>
        <div className="hero-ornament ornament-two"></div>

        <div className="hero-text">
          <span className="tag">AI-Powered Legal Search Platform</span>
          <h2>Smarter Access to Turkish Supreme Court Decisions</h2>
          <p>
            Justitay is an AI-powered legal search platform designed to help
            users find relevant Turkish Supreme Court decisions faster and more
            accurately through semantic search and natural language processing.
          </p>

          <div className="hero-buttons">
            <a
              href={DEMO_LINK}
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              Try Demo
            </a>

            <a href="#documentation" className="secondary-btn">
              View Documentation
            </a>
          </div>
        </div>

        <div className="hero-card floating-card">
          <h3>What Justitay Does</h3>
          <ul>
            <li>Searches legal decisions semantically</li>
            <li>Stores raw and cleaned legal texts</li>
            <li>Ranks results by contextual relevance</li>
            <li>Supports faster legal research</li>
          </ul>
        </div>
      </header>

      <section id="about" className="section">
        <div className="section-title">
          <span>01</span>
          <h2>About the Project</h2>
        </div>

        <p>
          Legal research often requires searching through long and complex court
          decisions. Traditional keyword-based search systems may fail when
          users do not know the exact legal terms or phrases. Justitay aims to
          solve this problem by focusing on the meaning of the user’s query.
        </p>

        <p>
          The system collects, cleans, stores, and processes Yargıtay decisions.
          It uses natural language processing techniques to improve search
          relevance and helps users access case law more efficiently.
        </p>

        <div className="objective-grid">
          <div className="objective-card">
            <h3>Problem</h3>
            <p>
              Finding relevant legal decisions is time-consuming when search is
              limited to exact keyword matching.
            </p>
          </div>

          <div className="objective-card">
            <h3>Solution</h3>
            <p>
              Justitay uses semantic search to understand the meaning of legal
              queries and return contextually relevant decisions.
            </p>
          </div>

          <div className="objective-card">
            <h3>Target Users</h3>
            <p>
              Lawyers, law students, academics, researchers, and anyone working
              with Turkish legal decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="section blue-section">
        <div className="section-title">
          <span>02</span>
          <h2>Objectives</h2>
        </div>

        <div className="list-grid">
          <div>Collect and organize Yargıtay decision data</div>
          <div>Clean and preprocess legal texts</div>
          <div>Store raw and processed decisions</div>
          <div>Develop an NLP-supported search system</div>
          <div>Rank results by semantic relevance</div>
          <div>Provide a user-friendly web interface</div>
        </div>
      </section>

      <section id="architecture" className="section architecture-section">
        <div className="section-title">
          <span>03</span>
          <h2>System Architecture</h2>
        </div>

        <div className="architecture">
          <div className="architecture-box">
            <h3>Frontend</h3>
            <p>
              Provides the user interface where users enter legal queries and
              view search results.
            </p>
          </div>

          <div className="arrow">→</div>

          <div className="architecture-box">
            <h3>Backend</h3>
            <p>
              Handles requests, processes queries, communicates with the
              database, and returns ranked results.
            </p>
          </div>

          <div className="arrow">→</div>

          <div className="architecture-box">
            <h3>Database</h3>
            <p>
              Stores decision metadata, raw texts, cleaned texts, summaries,
              keywords, and legal information.
            </p>
          </div>

          <div className="arrow">→</div>

          <div className="architecture-box">
            <h3>AI / NLP</h3>
            <p>
              Converts legal texts and user queries into semantic
              representations for similarity-based retrieval.
            </p>
          </div>
        </div>
      </section>

      <section className="section tech-section">
        <div className="section-title">
          <span>04</span>
          <h2>Technologies Used</h2>
        </div>

        <div className="tech-grid">
          <span>Python</span>
          <span>Flask</span>
          <span>PostgreSQL</span>
          <span>pgvector</span>
          <span>React</span>
          <span>Vite</span>
          <span>JavaScript</span>
          <span>NLP</span>
          <span>Sentence Transformers</span>
          <span>Semantic Search</span>
          <span>GitHub</span>
        </div>
      </section>

      <section id="documentation" className="section docs-section">
        <div className="section-title">
          <span>05</span>
          <h2>Project Documentation</h2>
        </div>

        <p>
          This section contains the main project documents prepared during the
          development of Justitay.
        </p>

        <div className="docs-grid">
          <a
            href="/analysis-report.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Analysis Report</h3>
            <p>
              Detailed analysis of the project problem, scope, requirements, and
              research background.
            </p>
          </a>

          <a
            href="/project-proposal.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Project Proposal</h3>
            <p>
              Initial proposal document describing the project idea, motivation,
              and expected outcomes.
            </p>
          </a>

          <a
            href="/project-specification.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Project Specification</h3>
            <p>
              Defines the functional and non-functional requirements of the
              Justitay system.
            </p>
          </a>

          <a
            href="/high-level-design.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>High Level Design</h3>
            <p>
              Explains the overall architecture, main components, and system
              design decisions.
            </p>
          </a>

          <a
            href="/test-plan.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Test Plan</h3>
            <p>
              Includes the testing strategy, planned test cases, and quality
              evaluation approach.
            </p>
          </a>

          <a
            href="/poster.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Project Poster</h3>
            <p>
              Graduation project poster prepared to present Justitay visually.
            </p>
          </a>

          <a
            href="/gbyf-poster.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>GBYF Poster</h3>
            <p>
              Poster prepared specifically for the Genç Beyinler Yeni Fikirler
              competition.
            </p>
          </a>

          <a
            href="/presentation-video.mp4"
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Presentation Video</h3>
            <p>
              MP4 presentation video introducing the project, system, and final
              results.
            </p>
          </a>

          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>GitHub Repository</h3>
            <p>Source code and project files.</p>
          </a>

          <a
            href={DEMO_LINK}
            target="_blank"
            rel="noreferrer"
            className="doc-card"
          >
            <h3>Live Demo</h3>
            <p>Try the working Justitay search interface.</p>
          </a>
        </div>
      </section>

      <section id="team" className="section team-section">
        <div className="section-title">
          <span>06</span>
          <h2>Team Members</h2>
        </div>

        <div className="team-grid">
          <div className="team-card">
            <h3>Hacer Gülmina Güney</h3>
          </div>

          <div className="team-card">
            <h3>Berkehan Saygın</h3>
          </div>

          <div className="team-card">
            <h3>Berkay Pazar</h3>
          </div>

          <div className="team-card">
            <h3>Hasan Kaan Güngör</h3>
          </div>
        </div>
      </section>

      <section id="supervisor" className="section supervisor-section">
        <div className="section-title">
          <span>07</span>
          <h2>Supervisor and Juries</h2>
        </div>

        <div className="supervisor-layout">
          <div className="supervisor-list">
            <h3>Supervisor</h3>
            <ul>
              <li>Prof. Dr. Gökçe Nur Yılmaz</li>
            </ul>

            <h3>Juries</h3>
            <ul>
              <li>Dr. Ayşe Yasemin Seydim</li>
              <li>Eren Ulu</li>
            </ul>
          </div>

          <div className="supervisor-highlight">
            <h3>Academic Evaluation</h3>
            <p>
              The Justitay project was developed under academic supervision and
              evaluated by jury members from the Department of Computer
              Engineering.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-glow contact-glow-one"></div>
        <div className="contact-glow contact-glow-two"></div>

        <div className="section-title">
          <span>08</span>
          <h2>Contact</h2>
        </div>

        <p>
          Justitay is developed as a Computer Engineering graduation project at
          TED University. For more information, you can contact the project team
          members below.
        </p>

        <div className="contact-box">
          <p>
            <strong>Project Name:</strong> Justitay
          </p>
          <p>
            <strong>Course:</strong> CMPE 492 Graduation Project
          </p>
          <p>
            <strong>University:</strong> TED University
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href={GITHUB_LINK} target="_blank" rel="noreferrer">
              View Repository
            </a>
          </p>
        </div>

        <div className="contact-grid">
          <a href="mailto:berkay.pazar@tedu.edu.tr" className="contact-card">
            <h3>Berkay Pazar</h3>
            <p>berkay.pazar@tedu.edu.tr</p>
          </a>

          <a href="mailto:hacer.guney@tedu.edu.tr" className="contact-card">
            <h3>Hacer Gülmina Güney</h3>
            <p>hacer.guney@tedu.edu.tr</p>
          </a>

          <a href="mailto:hasan.gungor@tedu.edu.tr" className="contact-card">
            <h3>Hasan Kaan Güngör</h3>
            <p>hasan.gungor@tedu.edu.tr</p>
          </a>

          <a
            href="mailto:berkehan.saygin@tedu.edu.tr"
            className="contact-card"
          >
            <h3>Berkehan Saygın</h3>
            <p>berkehan.saygin@tedu.edu.tr</p>
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Justitay. Powered by AI. Inspired by Justice.</p>
      </footer>
    </div>
  );
}

export default App;