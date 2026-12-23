import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: '01',
    name: 'The Quiet Residence',
    type: 'Private residence · 2025',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    className: 'project-tall'
  },
  {
    number: '02',
    name: 'House of Stillness',
    type: 'Hospitality · 2024',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
    className: 'project-wide'
  },
  {
    number: '03',
    name: 'A Study in Earth',
    type: 'Residential · 2024',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85',
    className: 'project-tall'
  }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Atelier Noir home">ATELIER <span>NOIR</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
        <span>{menuOpen ? 'CLOSE' : 'MENU'}</span><i className={menuOpen ? 'is-open' : ''} />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
        <a href="#studio" onClick={close}>Studio</a>
        <a href="#projects" onClick={close}>Projects</a>
        <a href="#approach" onClick={close}>Approach</a>
        <a href="#contact" onClick={close}>Contact <span>↗</span></a>
      </nav>
      <span className="header-index">EST. MMXXV / SPATIAL DESIGN</span>
    </header>
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const film = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      film
        .to('.hero-fallback', { scale: 1.2, xPercent: -3, yPercent: 1, ease: 'none', duration: 1 }, 0)
        .to('.hero-video', { scale: 1.2, xPercent: -3, yPercent: 1, ease: 'none', duration: 1 }, 0)
        .fromTo('.hero-copy', { y: 90, autoAlpha: 0, clipPath: 'inset(0 0 28% 0)' }, { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', ease: 'power2.out', duration: 0.42 }, 0.08)
        .fromTo('.hero-meta', { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'power2.out', duration: 0.22 }, 0.16)
        .fromTo('.hero-bottom', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'power2.out', duration: 0.22 }, 0.2)
        .to('.hero-copy', { y: -70, autoAlpha: 0, ease: 'power1.in', duration: 0.22 }, 0.62)
        .to('.hero-meta, .hero-bottom', { autoAlpha: 0, duration: 0.12 }, 0.66)
        .to('.hero-film-wash', { autoAlpha: 1, ease: 'power1.inOut', duration: 0.3 }, 0.7);

      if (video) {
        const syncVideo = () => {
          if (!video.duration || !Number.isFinite(video.duration)) return;
          const progress = film.scrollTrigger?.progress ?? 0;
          const target = Math.min(video.duration - 0.04, Math.max(0, progress * video.duration));
          if (Math.abs(video.currentTime - target) > 0.06) video.currentTime = target;
          video.classList.toggle('is-ready', video.readyState >= 2);
        };
        video.addEventListener('loadedmetadata', syncVideo);
        video.addEventListener('seeked', syncVideo);
        film.eventCallback('onUpdate', syncVideo);
        if (video.readyState >= 1) syncVideo();
      }
    }, section);

    return () => {
      ctx.revert();
      if (video) {
        video.removeEventListener('loadedmetadata', () => {});
        video.removeEventListener('seeked', () => {});
      }
    };
  }, []);

  return (
    <section className="hero" id="home" ref={sectionRef}>
      <div className="hero-media">
        <video
          ref={videoRef}
          className="hero-video"
          muted
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
          aria-label="Cinematic architectural interior film"
        >
          <source src={`${import.meta.env.BASE_URL}atelier-hero.mp4`} type="video/mp4" />
        </video>
        <div className="hero-fallback" />
        <div className="hero-shade" />
      </div>
      <div className="hero-film-wash" />
      <div className="hero-meta"><span>ARCHITECTURE / INTERIORS / OBJECTS</span><span>01 — 06</span></div>
      <div className="hero-copy">
        <p className="eyebrow">A PRACTICE IN SPACE & FORM</p>
        <h1>Spaces shaped<br /><em>by intention.</em></h1>
        <p className="hero-description">We explore the relationship between form, material and the human experience of space.</p>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>36° 08' 12.0&quot; N</span></div>
      <span className="hero-frame-label">ATELIER NOIR — A STUDY IN SPACE</span>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio section-pad" id="studio">
      <div className="section-kicker"><span>01 / THE STUDIO</span><span>THOUGHTFUL BY DESIGN</span></div>
      <div className="studio-grid">
        <h2 className="display-heading">We believe in<br />the <em>power</em> of<br />considered space.</h2>
        <div className="studio-note">
          <span className="small-rule" />
          <p>Architecture is more than the arrangement of walls and materials. It is the quiet choreography of light, proportion and feeling.</p>
          <p>Our work begins with listening — to the land, to the people who inhabit it, and to the possibilities held within each place.</p>
          <a className="text-link" href="#approach">OUR PHILOSOPHY <span>↗</span></a>
        </div>
      </div>
      <div className="studio-image">
        <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90" alt="Warm minimalist interior with sculptural architecture" loading="lazy" />
        <span>FIG. 01 — LIGHT AS A MATERIAL</span>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="section-kicker"><span>02 / SELECTED WORK</span><span>2024 — 2025</span></div>
      <div className="projects-heading"><h2 className="display-heading">A dialogue between<br /><em>place</em> and possibility.</h2><p>A selection of spaces shaped by context, craft and a sense of permanence.</p></div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.className}`} key={project.number}>
            <div className="project-image"><img src={project.image} alt={project.name} loading="lazy" /><span className="project-number">{project.number}</span><span className="project-arrow">↗</span></div>
            <div className="project-caption"><h3>{project.name}</h3><span>{project.type}</span></div>
          </article>
        ))}
      </div>
      <div className="projects-foot"><span>MORE WORK IN DEVELOPMENT</span><span>SELECTED PORTFOLIO / 2024—25</span></div>
    </section>
  );
}

function Materials() {
  return (
    <section className="materials" id="approach">
      <div className="materials-image">
        <img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=90" alt="Sculptural concrete architecture" loading="lazy" />
      </div>
      <div className="materials-copy">
        <div className="section-kicker"><span>03 / MATERIAL & FORM</span><span>AN HONEST PALETTE</span></div>
        <p className="eyebrow">BUILT TO BELONG</p>
        <h2 className="display-heading">The beauty<br />of <em>what is</em><br />essential.</h2>
        <p className="materials-description">We work with materials that reveal their character over time — stone, timber, earth and light. Each is selected not only for how it looks, but for how it makes a space feel.</p>
        <div className="material-list"><span>LIMESTONE</span><span>RAW CONCRETE</span><span>NATURAL TIMBER</span><span>DAYLIGHT</span></div>
      </div>
    </section>
  );
}

function Approach() {
  const items = [
    ['01', 'Listen & observe', 'Understanding the site, its context and the people who will call it their own.'],
    ['02', 'Explore & define', 'Testing ideas through sketches, models, material studies and dialogue.'],
    ['03', 'Make & refine', 'Bringing every detail into focus, from the larger gesture to the smallest junction.']
  ];
  return (
    <section className="approach section-pad">
      <div className="section-kicker"><span>04 / OUR APPROACH</span><span>FROM FIRST THOUGHT TO LAST DETAIL</span></div>
      <div className="approach-intro"><h2 className="display-heading">A process guided<br />by <em>curiosity.</em></h2><p>Every project is different. Our process gives each one the attention, rigour and room to become what it needs to be.</p></div>
      <div className="process-list">
        {items.map(([number, title, description]) => <div className="process-item" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><span className="process-plus">＋</span></div>)}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact section-pad" id="contact">
      <div className="section-kicker"><span>05 / BEGIN A CONVERSATION</span><span>ATELIER NOIR — 2025</span></div>
      <p className="eyebrow">HAVE A PLACE IN MIND?</p>
      <h2 className="display-heading">Let's make<br /><em>room for wonder.</em></h2>
      <a className="contact-link" href="mailto:studio@ateliernoir.example">START A CONVERSATION <span>↗</span></a>
      <div className="footer-bottom"><a className="wordmark" href="#home">ATELIER <span>NOIR</span></a><span>ARCHITECTURE & SPATIAL DESIGN</span><a href="#home">BACK TO TOP ↑</a></div>
      <p className="disclaimer">ATELIER NOIR IS A FICTIONAL CREATIVE STUDY.</p>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.section-kicker, .display-heading, .studio-note, .project-card, .process-item').forEach((element) => {
        gsap.fromTo(element,
          { y: 54, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.15, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true } }
        );
      });

      gsap.utils.toArray('.studio-image img, .project-image img, .materials-image img').forEach((image) => {
        gsap.fromTo(image,
          { scale: 1.16, yPercent: 5 },
          { scale: 1, yPercent: -3, ease: 'none',
            scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 1.1 } }
        );
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        const image = card.querySelector('.project-image');
        if (!image) return;
        gsap.fromTo(image, { clipPath: 'inset(8% 0 8% 0)' }, {
          clipPath: 'inset(0% 0 0% 0)', ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 82%', end: 'top 35%', scrub: 0.8 }
        });
      });

      gsap.fromTo('.materials-copy', { x: 46, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.materials', start: 'top 68%', once: true }
      });
    });
    return () => ctx.revert();
  }, []);

  return <><Header /><main><Hero /><Studio /><Projects /><Materials /><Approach /></main><Contact /></>;
}