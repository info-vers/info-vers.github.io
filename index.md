---
layout: single
title: "Despre mine / About me"
permalink: /
author_profile: false
classes: wide
---

<div class="cv-shell">
  <header class="cv-header">
    <div class="cv-columns cv-header__kickers">
      <div class="cv-language" lang="ro">
        <p class="cv-kicker">-> Mentor de informatică</p>
        <p class="cv-kicker">-> Educator</p> 
        <p class="cv-kicker">-> Creator digital</p>
      </div>
      <div class="cv-language" lang="en">
        <p class="cv-kicker">-> Computer Science Mentor</p> 
        <p class="cv-kicker">-> Educator</p> 
        <p class="cv-kicker">-> Creative Technologist</p>
      </div>
    </div>
    <h1>InfoVers</h1>
    <div class="cv-columns cv-header__details">
      <div class="cv-language" lang="ro">
        <p class="cv-role">Îi ajut pe elevi să construiască proiecte reale de programare, să capete încredere și să-și dezvolte competențe pentru viitor.</p>
        <p class="cv-header__meta">România <span>La distanță / Online</span><span>Mentorat • Predare • Proiectare de proiecte</span></p>
      </div>
      <div class="cv-language" lang="en">
        <p class="cv-role">I help students build real coding projects, confidence, and skills for the future. I also help them prepare for exams.</p>
        <p class="cv-header__meta">Romania <span>Remote / Online</span><span>Mentorship • Teaching • Project Design</span></p>
      </div>
    </div>
  </header>

  <section class="cv-section" aria-label="Experience / Experiență">
    <div class="cv-section__titles">
      <h2 lang="ro">Experiență</h2>
      <h2 lang="en">Experience</h2>
    </div>
    <div class="cv-timeline">
      <article class="cv-job">
        <div class="cv-columns">
          <div class="cv-language" lang="ro">
            <h3>Inginer Programator</h3>
            <ul>
              <p>De mai mult de 30 de ani, dezvoltator de software C/C++ în diverse industrii, pentru: Electric Film, Technosoft, Wirtek, Altran, Capgemini și Bosch.
              Mamă mândră a doi băieți foarte deștepți.</p>
            </ul>
          </div>
          <div class="cv-language" lang="en">
            <h3>Software Engineer</h3>
            <ul>
              <p>C/C++ Software Developer with 30+ years of experience across diverse industries, having worked for Electric Film, Technosoft, Wirtek, Altran, Capgemini and Bosch.</p>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="cv-section">
    <div class="cv-section__titles">
      <h2 lang="ro">Puncte forte</h2>
      <h2 lang="en">Highlights</h2>
    </div>
    <div class="cv-columns">
      <div class="cv-language" lang="ro">
        <ul class="cv-highlights">
          <li>Învățare prin proiecte care îi menține pe elevi motivați și implicați.</li>
          <li>Un parcurs clar, de la logica pentru începători la proiecte gata de inclus în portofoliu.</li>
          <li>Sprijin pentru încredere academică, învățare structurată și rezolvarea problemelor din viața reală.</li>
        </ul>
      </div>
      <div class="cv-language" lang="en">
        <ul class="cv-highlights">
          <li>Project-based learning that keeps students motivated and accountable.</li>
          <li>A clear path from beginner logic to portfolio-ready projects.</li>
          <li>Support for academic confidence, structured learning, and real-world problem solving.</li>
        </ul>
      </div>
    </div>
  </section>
</div>

<style>
  .cv-shell {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1.5rem 0 3rem;
  }

  .cv-header {
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(217, 154, 114, 0.24);
  }

  .cv-header__kickers {
    margin-bottom: 0.8rem;
  }

  .cv-header h1 {
    margin: 0 0 0.5rem;
    font-size: clamp(2.6rem, 5vw, 4.5rem);
    line-height: 1;
  }

  .cv-columns,
  .cv-section__titles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
  }

  .cv-language {
    min-width: 0;
  }

  .cv-language + .cv-language {
    padding-left: 2rem;
    border-left: 1px solid rgba(217, 154, 114, 0.24);
  }

  .cv-language .cv-kicker {
    margin: 0;
    color: #d99a72;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    line-height: 1.5;
    text-transform: uppercase;
  }

  .cv-role {
    margin: 0;
    font-size: 1.08rem;
    line-height: 1.7;
    color: rgba(243, 239, 233, 0.9);
  }

  .cv-language .cv-header__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem 1rem;
    margin: 1rem 0 0;
    color: #d99a72;
    font-size: 0.9rem;
    font-weight: 600;
  }

  .cv-section {
    padding: 2rem 0;
    border-bottom: 1px solid rgba(217, 154, 114, 0.18);
  }

  .cv-section__titles {
    margin-bottom: 1rem;
  }

  .cv-section__titles h2 {
    margin: 0;
    color: #f4d7b5;
    font-size: 1.2rem;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }

  .cv-language p,
  .cv-language ul {
    color: rgba(243, 239, 233, 0.86);
    line-height: 1.8;
  }

  .cv-language > p:not(.cv-kicker):not(.cv-role):not(.cv-header__meta) {
    margin: 0;
  }

  .cv-timeline {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .cv-job {
    padding-top: 1.25rem;
    border-top: 1px solid rgba(217, 154, 114, 0.14);
  }

  .cv-job:first-child {
    padding-top: 0;
    border-top: 0;
  }

  .cv-job__period {
    margin: 0 0 0.8rem;
    color: #d99a72;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .cv-job__period span {
    color: rgba(243, 239, 233, 0.48);
  }

  .cv-job h3 {
    margin: 0 0 0.25rem;
    font-size: 1.22rem;
  }

  .cv-job .cv-job__meta {
    margin: 0 0 0.65rem;
    color: rgba(243, 239, 233, 0.68);
    font-size: 0.9rem;
  }

  .cv-job ul,
  .cv-highlights {
    margin: 0;
    padding-left: 1.2rem;
  }

  .cv-education {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .cv-education__item {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 1rem;
    border: 1px solid rgba(217, 154, 114, 0.2);
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.02);
  }

  .cv-education__item span {
    color: rgba(243, 239, 233, 0.76);
    line-height: 1.6;
  }

  .cv-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .cv-skills span {
    display: inline-flex;
    align-items: center;
    padding: 0.55rem 0.8rem;
    border: 1px solid rgba(217, 154, 114, 0.2);
    border-radius: 999px;
    background: rgba(183, 107, 82, 0.12);
    color: #f4d7b5;
    font-size: 0.9rem;
    font-weight: 600;
  }

  @media (max-width: 760px) {
    .cv-columns,
    .cv-section__titles {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .cv-header__kickers {
      gap: 0.5rem;
    }

    .cv-language + .cv-language {
      padding: 1rem 0 0;
      border-top: 1px solid rgba(217, 154, 114, 0.18);
      border-left: 0;
    }

    .cv-section__titles {
      gap: 0.35rem;
    }

    .cv-education__item {
      height: auto;
    }
  }
</style>
