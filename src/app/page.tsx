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
              <div className="building-page building-page-lead">
                <div className="building-intro">
                  <h2 id="building-title">What we’re building</h2>
                  <p className="building-note">
                    Technology and AI are moving faster than most people can follow. We build
                    products that make that pace usable. Angel investors backing this work are
                    invited to contact us below.
                  </p>
                </div>
                <div className="project-row">
                  <div className="project-copy">
                    <p className="project-name">Stay Connected</p>
                    <p className="project-description">
                      Plain-language tech help for older adults, built for a world where AI keeps
                      changing the rules.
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
                      A Chrome extension that shows the mobile email preview before a message is
                      sent.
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
              <div className="building-page">
                <div className="project-row">
                  <div className="project-copy">
                    <p className="project-name">Work Nearby</p>
                    <p className="project-description">
                      Local jobs for Ontario workers 50 and older, written clearly enough to act on
                      this week.
                    </p>
                    <a
                      className="project-link"
                      href="https://work-nearby-seven.vercel.app/jobs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Work Nearby ↗
                    </a>
                  </div>
                  <img
                    className="project-visual project-logo"
                    src="/work-nearby-logo.svg"
                    alt="Work Nearby logo with a teal map pin on a pale rounded square."
                  />
                </div>
              </div>
            </div>
          </section>
          <section className="section connect" id="contact" aria-labelledby="contact-title">
            <div className="connect-inner">
              <h2 id="contact-title">Contact Us</h2>
              <div className="contact-card">
                <p>Questions or just want to say hello?</p>
                <a href="mailto:hello@envoydirect.co">hello@envoydirect.co&nbsp; ↗</a>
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
