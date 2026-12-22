import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#mission" aria-label="Envoy Direct home">
          envoy<i>direct</i>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#building">What We’re Building</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </header>
      <main>
        <div className="pages">
          <section className="section mission" id="mission" aria-labelledby="mission-title">
            <div className="mission-inner">
              <h1 id="mission-title">
                Modern technology,
                <br />
                made easier.
              </h1>
              <p>
                We build apps, browser extensions and AI-powered software that make technology
                simpler, starting with tech help for older adults.
              </p>
            </div>
          </section>
          <section className="section about" id="about" aria-label="About Envoy Direct">
            <p>
              Envoy Direct is a forward-facing AI and technology company. We make modern
              technology easier to use through thoughtful apps, extensions and software.
            </p>
          </section>
          <section className="section building" id="building" aria-labelledby="building-title">
            <div className="building-inner">
              <div className="building-page">
                <h2 id="building-title">What we’re building</h2>
                <div className="project-row">
                  <div className="project-copy">
                    <p className="project-name">Stay Connected</p>
                    <p className="project-description">
                      Friendly tech help for older adults,
                      <br />
                      in plain language.
                    </p>
                    <a
                      className="project-link"
                      href="https://stay-connected-eta.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Stay Connected ↗
                    </a>
                  </div>
                  <img
                    className="project-visual project-logo"
                    src="/stay-connected-logo.png"
                    alt="Stay Connected logo with a Wi-Fi symbol and digital literacy tagline."
                  />
                </div>
              </div>
              <div className="building-page">
                <div className="project-row">
                  <div className="project-copy">
                    <p className="project-name">VeloMail</p>
                    <p className="project-description">
                      A Chrome extension for mobile email previews.
                    </p>
                    <a
                      className="project-link"
                      href="https://chromewebstore.google.com/detail/velomail-%E2%80%94-mobile-preview/gifcnmheckieogmpnohkhajjhnelmico?pli=1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View in Chrome Web Store ↗
                    </a>
                  </div>
                  <img
                    className="project-visual project-logo"
                    src="/velomail-icon.png"
                    alt="VeloMail icon with a white V on a light blue rounded square."
                  />
                </div>
              </div>
            </div>
          </section>
          <section className="section connect" id="contact" aria-labelledby="contact-title">
            <div className="connect-inner">
              <h2 id="contact-title">Stay in touch</h2>
              <div className="touchpoint-grid">
                <section className="signup" aria-labelledby="signup-title">
                  <h3 id="signup-title">Follow what we’re building</h3>
                  <p>
                    A monthly note with fresh projects, useful product updates, and one practical
                    tech tip to try.
                  </p>
                  <NewsletterForm />
                </section>
                <section className="contact-card" aria-labelledby="contact-option-title">
                  <h3 id="contact-option-title">Contact</h3>
                  <p>Questions or just want to say hello?</p>
                  <a href="mailto:hello@envoydirect.co">hello@envoydirect.co&nbsp; ↗</a>
                </section>
              </div>
              <footer className="footer">
                <a className="brand" href="#mission">
                  envoy<i>direct</i>
                </a>
              </footer>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
