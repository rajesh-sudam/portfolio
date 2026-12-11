/* ============================================================
   RAJESH SUDAM — PORTFOLIO ENGINE
   Renders the sections from PROFILE (content.js) and adds the
   small interactions: theme toggle, mobile menu, terminal typing,
   scroll reveal and active navigation.
   ============================================================ */

(function () {
  "use strict";

  const app = document.getElementById("app");
  const root = document.documentElement;

  /* ---------- helpers ---------- */
  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  const arrow = '<span class="btn-arrow" aria-hidden="true">→</span>';
  const downloadArrow = '<span class="btn-arrow" aria-hidden="true">↓</span>';

  /* ---------- hero ---------- */
  function renderHero() {
    const h = PROFILE.hero;
    const title = h.title
      .map((line, i) => (i === h.title.length - 1 ? `<span class="hl">${esc(line)}</span>` : esc(line)))
      .join("<br>");

    const facts = h.facts.map((f) => `<li>${esc(f)}</li>`).join("");

    const termLines = PROFILE.terminal.lines
      .map(
        (l) => `
        <p class="term-line term-cmd"><span class="prompt">$</span> <span class="cmd" data-text="${esc(l.command)}">${esc(l.command)}</span></p>
        <p class="term-line term-out">${esc(l.output)}</p>`
      )
      .join("");

    return `
      <section class="hero wrap" id="top">
        <div class="hero-copy">
          <p class="status-pill"><span class="led" aria-hidden="true"></span>${esc(h.status)}</p>
          <p class="kicker">${esc(h.kicker)}</p>
          <h1>${title}</h1>
          <p class="hero-intro">${esc(h.intro)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(h.primaryCta.href)}">${esc(h.primaryCta.label)} ${arrow}</a>
            <a class="btn btn-ghost" href="${esc(h.secondaryCta.href)}" download>${esc(h.secondaryCta.label)} ${downloadArrow}</a>
          </div>
          <ul class="hero-facts">${facts}</ul>
        </div>

        <div class="hero-terminal">
          <div class="term-window">
            <div class="term-bar">
              <span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="term-path">${esc(PROFILE.terminal.user)}:${esc(PROFILE.terminal.path)}</span>
              <span class="term-tag">TTY1</span>
            </div>
            <div class="term-body" id="termBody">${termLines}<span class="term-cursor" aria-hidden="true"></span></div>
          </div>
          <p class="term-caption">// a quick summary, in the format I know best</p>
        </div>
      </section>

      <div class="ticker" aria-hidden="true">
        <div class="ticker-track">
          ${PROFILE.ticker.map((t) => `<span>${esc(t)}</span><b>◆</b>`).join("")}
          ${PROFILE.ticker.map((t) => `<span>${esc(t)}</span><b>◆</b>`).join("")}
        </div>
      </div>

      <section class="stats wrap" aria-label="At a glance">
        ${PROFILE.stats
          .map(
            (s) => `
          <div class="stat">
            <strong>${esc(s.value)}</strong>
            <span>${esc(s.label)}</span>
            <small>${esc(s.note)}</small>
          </div>`
          )
          .join("")}
      </section>
    `;
  }

  /* ---------- about ---------- */
  function renderAbout() {
    const a = PROFILE.about;
    return `
      <section id="about" class="section wrap">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">${esc(a.eyebrow)}</p>
            <h2>${esc(a.heading)}</h2>
          </div>
          <p class="section-note">Plain English first. The technical detail is further down.</p>
        </div>
        <div class="about-grid">
          <div class="about-lead reveal">
            <p>${esc(a.lead)}</p>
            ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
          <div class="about-cards">
            ${a.cards
              .map(
                (c, i) => `
              <article class="about-card reveal" style="--d:${i * 60}ms">
                <span class="glyph" aria-hidden="true">${esc(c.glyph)}</span>
                <h3>${esc(c.title)}</h3>
                <p>${esc(c.text)}</p>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    const e = PROFILE.experience;
    return `
      <section id="experience" class="section section-tint">
        <div class="wrap">
          <div class="section-head reveal">
            <div>
              <p class="eyebrow">${esc(e.eyebrow)}</p>
              <h2>${esc(e.heading)}</h2>
            </div>
            <p class="section-note">${esc(e.note)}</p>
          </div>

          <div class="timeline">
            ${e.jobs
              .map(
                (j, i) => `
              <article class="job reveal" style="--d:${i * 50}ms">
                <div class="job-date"><span>${esc(j.start)}</span><i></i><span>${esc(j.end)}</span></div>
                <div class="job-card">
                  <div class="job-top">
                    <h3>${esc(j.role)}</h3>
                    <span class="job-loc">${esc(j.location)}</span>
                  </div>
                  <p class="job-org">${esc(j.org)}</p>
                  <p class="job-summary">${esc(j.summary)}</p>
                  <ul class="job-list">${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
                  <ul class="tag-list">${j.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- projects ---------- */
  function renderReadout() {
    return `
      <div class="project-readout" aria-label="Research results">
        <div class="readout-item">
          <div class="readout-row">
            <span>BITS PER CHARACTER</span>
            <strong>8.000 <i>→</i> 1.767</strong>
          </div>
          <div class="readout-bar"><i style="width:22%"></i></div>
        </div>
        <div class="readout-item">
          <div class="readout-row">
            <span>SEMANTIC SIMILARITY</span>
            <strong>0.95</strong>
          </div>
          <div class="readout-bar"><i style="width:95%"></i></div>
        </div>
        <p class="readout-note">77.9% smaller · 85 of 100 human checks rated equivalent or near-equivalent</p>
      </div>`;
  }

  function renderProjects() {
    const p = PROFILE.projects;
    return `
      <section id="projects" class="section wrap">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">${esc(p.eyebrow)}</p>
            <h2>${esc(p.heading)}</h2>
          </div>
          <p class="section-note">${esc(p.note)}</p>
        </div>

        <div class="project-grid">
          ${p.items
            .map(
              (item, i) => `
            <article class="project-card ${i === 0 ? "project-feature" : ""} reveal" style="--d:${i * 50}ms">
              <div class="card-top">
                <span class="card-id">PROJECT_${esc(item.id)}.TXT</span>
                <span class="chip chip-${esc(item.statusType)}">${esc(item.status)}</span>
              </div>
              <h3>${esc(item.title)}</h3>
              <p class="project-sub">${esc(item.subtitle)}</p>
              ${i === 0 ? renderReadout() : ""}
              <dl class="project-details">
                <div><dt>Problem</dt><dd>${esc(item.problem)}</dd></div>
                <div><dt>What I built</dt><dd>${esc(item.built)}</dd></div>
                <div><dt>Result</dt><dd>${esc(item.result)}</dd></div>
              </dl>
              <ul class="tag-list">${item.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
              ${item.link ? `<a class="card-link" href="${esc(item.link)}" target="_blank" rel="noreferrer">${esc(item.linkLabel)} ${arrow}</a>` : '<span class="card-link card-link-static">Peer-reviewed publication · AICS 2025</span>'}
            </article>`
            )
            .join("")}
        </div>

        <article class="concept-card reveal">
          <div class="concept-top">
            <span class="chip chip-concept">CONCEPT · IN DEVELOPMENT</span>
            <span class="card-id">WORKBENCH.TXT</span>
          </div>
          <h3>${esc(p.concept.title)}</h3>
          <p>${esc(p.concept.text)}</p>
          <ul class="tag-list">${p.concept.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </article>
      </section>
    `;
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    const s = PROFILE.skills;
    return `
      <section id="skills" class="section section-tint">
        <div class="wrap">
          <div class="section-head reveal">
            <div>
              <p class="eyebrow">${esc(s.eyebrow)}</p>
              <h2>${esc(s.heading)}</h2>
            </div>
            <p class="section-note">${esc(s.note)}</p>
          </div>
          <div class="skills-grid">
            ${s.groups
              .map(
                (g, i) => `
              <article class="skill-card reveal" style="--d:${i * 40}ms">
                <div class="skill-head"><span class="skill-no">${esc(g.no)}</span><h3>${esc(g.title)}</h3></div>
                <p class="skill-plain">${esc(g.plain)}</p>
                <ul class="skill-items">${g.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- education ---------- */
  function renderEducation() {
    const e = PROFILE.education;
    return `
      <section id="education" class="section wrap">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">${esc(e.eyebrow)}</p>
            <h2>${esc(e.heading)}</h2>
          </div>
          <p class="section-note">Qualifications, certificates and the work that earned them.</p>
        </div>

        <div class="edu-grid">
          <div class="edu-col reveal">
            <h3 class="col-title"><span>01</span> Degrees</h3>
            ${e.degrees
              .map(
                (d) => `
              <article class="degree-card">
                <div class="degree-top"><span class="degree-dates">${esc(d.dates)}</span><span class="degree-result">${esc(d.result)}</span></div>
                <h4>${esc(d.title)}</h4>
                <p>${esc(d.org)}</p>
              </article>`
              )
              .join("")}
          </div>

          <div class="edu-col reveal">
            <h3 class="col-title"><span>02</span> Certifications</h3>
            <ul class="cert-list">
              ${e.certifications.map((c) => `<li><span aria-hidden="true">✓</span>${esc(c)}</li>`).join("")}
            </ul>
          </div>

          <div class="edu-col reveal">
            <h3 class="col-title"><span>03</span> Achievements</h3>
            <ul class="award-list">
              ${e.achievements
                .map(
                  (a) => `
                <li>
                  <strong>${esc(a.title)}</strong>
                  <span>${esc(a.text)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- services ---------- */
  function renderServices() {
    const s = PROFILE.services;
    return `
      <section id="services" class="section section-tint">
        <div class="wrap">
          <div class="section-head reveal">
            <div>
              <p class="eyebrow">${esc(s.eyebrow)}</p>
              <h2>${esc(s.heading)}</h2>
            </div>
            <p class="section-note">${esc(s.note)}</p>
          </div>

          <div class="service-list">
            ${s.items
              .map(
                (item, i) => `
              <article class="service-row reveal" style="--d:${i * 40}ms">
                <span class="service-no">${esc(item.no)}</span>
                <div class="service-copy"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>
                <span class="service-arrow" aria-hidden="true">↗</span>
              </article>`
              )
              .join("")}
          </div>

          <a class="btn btn-primary service-cta" href="${esc(s.cta.href)}">${esc(s.cta.label)} ${arrow}</a>
        </div>
      </section>
    `;
  }

  /* ---------- contact ---------- */
  function renderContact() {
    const c = PROFILE.contact;
    return `
      <section id="contact" class="contact-section">
        <div class="wrap contact-panel reveal">
          <div class="contact-copy">
            <p class="eyebrow">${esc(c.eyebrow)}</p>
            <h2>${esc(c.heading)}</h2>
            <p class="contact-text">${esc(c.text)}</p>
            <a class="contact-email" href="mailto:${esc(PROFILE.meta.email)}">${esc(c.emailLabel)} <span aria-hidden="true">↗</span></a>
            <p class="contact-note">${esc(c.note)}</p>
          </div>
          <div class="contact-side">
            <p class="contact-side-title">// ELSEWHERE</p>
            <ul class="contact-links">
              ${c.links
                .map(
                  (l) => `
                <li>
                  <a href="${esc(l.href)}"${l.download ? " download" : ' target="_blank" rel="noreferrer"'}>
                    <span class="link-label">${esc(l.label)}</span>
                    <span class="link-value">${esc(l.value)}</span>
                    <span class="link-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>`
                )
                .join("")}
            </ul>
            <div class="work-auth">
              <span class="led" aria-hidden="true"></span>
              <div><strong>Work authorisation</strong><p>Stamp 1G — full right to work in Ireland. Open to roles that offer sponsorship or a Critical Skills Employment Permit.</p></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const f = PROFILE.footer;
    return `
      <div class="footer-row">
        <span>© ${new Date().getFullYear()} ${esc(PROFILE.meta.name)}</span>
        <span class="footer-mid">${esc(f.line)}</span>
        <span class="footer-status"><span class="led" aria-hidden="true"></span>${esc(f.status)}</span>
      </div>
      <div class="footer-row footer-small">
        <span>Last updated ${esc(PROFILE.meta.lastUpdated)} · ${esc(PROFILE.meta.location)}</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    `;
  }

  /* ---------- mount ---------- */
  app.innerHTML = [
    renderHero(),
    renderAbout(),
    renderExperience(),
    renderProjects(),
    renderSkills(),
    renderEducation(),
    renderServices(),
    renderContact()
  ].join("");
  document.getElementById("footer-app").innerHTML = renderFooter();

  /* ---------- theme ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const isCrt = theme === "crt";
    root.setAttribute("data-theme", isCrt ? "crt" : "paper");
    themeToggle.setAttribute("aria-pressed", String(isCrt));
    themeLabel.textContent = isCrt ? "PAPER MODE" : "CRT MODE";
    if (themeColor) themeColor.setAttribute("content", isCrt ? "#050d08" : "#e7dfc8");
    try { localStorage.setItem("rs-theme", theme); } catch (e) { /* private mode */ }
  }

  let savedTheme = "paper";
  try { savedTheme = localStorage.getItem("rs-theme") || "paper"; } catch (e) { /* ignore */ }
  applyTheme(savedTheme === "crt" ? "crt" : "paper");

  themeToggle.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "crt" ? "paper" : "crt");
  });

  /* ---------- mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  function closeMenu() {
    document.body.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "MENU";
  }

  menuToggle.addEventListener("click", function () {
    const open = document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "CLOSE" : "MENU";
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  /* ---------- sticky header state ---------- */
  const header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- terminal typing ---------- */
  const termBody = document.getElementById("termBody");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (termBody) {
    termBody.setAttribute(
      "aria-label",
      "Terminal summary: " + PROFILE.terminal.lines.map(function (l) { return l.command + ": " + l.output; }).join(". ")
    );

    const lines = Array.prototype.slice.call(termBody.querySelectorAll(".term-line"));

    if (reduceMotion) {
      lines.forEach(function (line) { line.classList.add("is-on"); });
    } else {
      let index = 0;
      const step = function () {
        if (index >= lines.length) return;
        const line = lines[index++];
        line.classList.add("is-on");
        const cmd = line.querySelector(".cmd");
        if (cmd) {
          const full = cmd.getAttribute("data-text") || "";
          let count = 0;
          cmd.textContent = "";
          const timer = setInterval(function () {
            count += 1;
            cmd.textContent = full.slice(0, count);
            if (count >= full.length) {
              clearInterval(timer);
              setTimeout(step, 280);
            }
          }, 26);
        } else {
          setTimeout(step, 200);
        }
      };
      setTimeout(step, 550);
    }
  }

  /* ---------- reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ---------- active nav link ---------- */
  const navLinks = Array.prototype.slice.call(siteNav.querySelectorAll("a"));
  const sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (section) { navObserver.observe(section); });
  }
})();
