const programs = [
  { number: "01", title: "Health education", text: "Clear, practical learning experiences that help people understand their health and make informed decisions." },
  { number: "02", title: "Prevention initiatives", text: "Community-centered outreach that brings prevention, screening awareness, and early action closer to home." },
  { number: "03", title: "Wellness resources", text: "Accessible tools and trusted guidance designed to support healthier families and stronger communities." },
];

const resources = ["Understanding preventive care", "Preparing for a health screening", "Building healthy habits at home"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="HLE Alliance home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span><strong>HLE</strong> Alliance</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#programs">Programs</a><a href="#resources">Resources</a><a href="#contact">Contact</a></nav>
        <a className="button button-small" href="#get-involved">Get involved</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Healthy Living Education Alliance</p>
          <h1>Health knowledge should belong to <em>everyone.</em></h1>
          <p className="hero-lede">We empower communities through health education, prevention, and accessible wellness resources—so every person can make informed choices for a healthier life.</p>
          <div className="hero-actions"><a className="button" href="#programs">Explore our work <span>↗</span></a><a className="text-link" href="#about">Our story <span>→</span></a></div>
        </div>
        <div className="hero-art" aria-label="A growing community represented by connected circles">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="sun"><span>Health</span><strong>starts with<br />understanding.</strong></div><div className="leaf leaf-one" /><div className="leaf leaf-two" /><div className="dot dot-one" /><div className="dot dot-two" />
        </div>
      </section>

      <section className="proof-strip" aria-label="Our approach"><p><span>Learn</span> Build practical health knowledge</p><p><span>Prevent</span> Act earlier with confidence</p><p><span>Thrive</span> Strengthen community wellbeing</p></section>

      <section className="section about" id="about">
        <div><p className="eyebrow">Why we exist</p><h2>Better health begins with a clear next step.</h2></div>
        <div className="about-copy"><p className="large-copy">Healthy Living Education Alliance is a nonprofit committed to improving community health through education, prevention initiatives, and accessible wellness resources.</p><p>We meet people with useful information they can understand and act on. By connecting clinical insight with community needs, we help close knowledge gaps and make healthier choices feel possible.</p></div>
      </section>

      <section className="section programs" id="programs">
        <div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Education that moves people forward.</h2></div><p>Our work is designed to be practical, inclusive, and rooted in the needs of the communities we serve.</p></div>
        <div className="program-grid">{programs.map((program) => <article key={program.number}><span>{program.number}</span><div className={`program-icon icon-${program.number}`} aria-hidden="true" /><h3>{program.title}</h3><p>{program.text}</p></article>)}</div>
      </section>

      <section className="section leadership">
        <div className="leadership-inner">
          <figure className="founder-photo">
            <img src="/dr-al-william-robaina.png" alt="Dr. Al William Robaina, founder and president of Healthy Living Education Alliance" />
            <figcaption><strong>Dr. Al William Robaina</strong><span>Founder, President &amp; Head MD</span></figcaption>
          </figure>
          <div className="leadership-message">
            <div className="quote-mark">“</div>
            <blockquote>Our vision is a community where credible health knowledge is not a privilege, but a shared foundation for living well.</blockquote>
            <div className="leaders"><p><strong>Chris Robaina</strong><span>Vice President &amp; Head of Non-Clinical Staff</span></p></div>
          </div>
        </div>
      </section>

      <section className="section resources" id="resources">
        <div><p className="eyebrow">Knowledge for everyday health</p><h2>Start with something useful.</h2><p>Our resource library is growing. These practical guides are the first topics we’re developing for the community.</p></div>
        <div className="resource-list">{resources.map((resource, index) => <div key={resource}><span>0{index + 1}</span><strong>{resource}</strong><i>Coming soon</i></div>)}</div>
      </section>

      <section className="cta" id="get-involved"><p className="eyebrow">Make health knowledge travel further</p><h2>Help us build a healthier, better-informed community.</h2><div><a className="button button-light" href="#contact">Partner with us <span>↗</span></a><a className="button button-outline" href="#contact">Support our mission</a></div></section>

      <footer id="contact">
        <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span><strong>HLE</strong> Alliance</span></a><p>Empowering communities through health education, prevention, and wellness resources.</p></div>
        <div><h3>Explore</h3><a href="#about">About us</a><a href="#programs">Programs</a><a href="#resources">Resources</a></div>
        <div><h3>Connect</h3><a href="mailto:info@hlealliance.org">info@hlealliance.org</a><a href="#get-involved">Get involved</a><a href="#get-involved">Donate</a></div>
        <div className="footer-bottom"><p>© 2026 Healthy Living Education Alliance. All rights reserved.</p><p>HLEAlliance.org</p></div>
      </footer>
    </main>
  );
}
