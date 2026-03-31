// Year
      document.getElementById("year").textContent = new Date().getFullYear();
      // Scroll progress + navbar
      window.addEventListener("scroll", () => {
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        document.getElementById("scroll-progress").style.width =
          (total > 0 ? (window.scrollY / total) * 100 : 0) + "%";
        document
          .getElementById("navbar")
          .classList.toggle("scrolled", window.scrollY > 20);
      });
      // Hamburger
      document.getElementById("hamburger").addEventListener("click", () => {
        const menu = document.getElementById("mobile-menu");
        menu.classList.toggle("open");
        document.getElementById("hamburger").textContent =
          menu.classList.contains("open") ? "✕" : "☰";
      });
      document.querySelectorAll("#mobile-menu a").forEach((a) => {
        a.addEventListener("click", () => {
          document.getElementById("mobile-menu").classList.remove("open");
          document.getElementById("hamburger").textContent = "☰";
        });
      });
      // Fade-up on scroll
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
            }
          });
        },
        { threshold: 0.15 },
      );
      document
        .querySelectorAll(".fade-up")
        .forEach((el) => observer.observe(el));
      // Fetch GitHub repos
      fetch(
        "https://api.github.com/users/musabshaikhh/repos?sort=updated&per_page=6",
      )
        .then((r) => r.json())
        .then((repos) => {
          const container = document.getElementById("github-repos");
          container.innerHTML = repos
            .slice(0, 6)
            .map(
              (r) => `
        <div class="card fade-up">
          <h3>${r.name}</h3>
          <p>${r.description || "No description"}</p>
          <div style="margin:0.75rem 0;display:flex;flex-wrap:wrap;gap:0.25rem;">
            ${r.language ? `<span class="badge">${r.language}</span>` : ""}
            ${(r.topics || [])
              .slice(0, 3)
              .map((t) => `<span class="badge">${t}</span>`)
              .join("")}
          </div>
          <div style="display:flex;gap:0.5rem;">
            ${r.homepage ? `<a href="${r.homepage}" target="_blank" class="btn btn-primary" style="font-size:0.8rem;">Live ↗</a>` : ""}
            <a href="${r.html_url}" target="_blank" class="btn btn-outline" style="font-size:0.8rem;">GitHub ↗</a>
          </div>
        </div>
      `,
            )
            .join("");
          container
            .querySelectorAll(".fade-up")
            .forEach((el) => observer.observe(el));
        })
        .catch(() => {
          document.getElementById("github-repos").innerHTML =
            '<p style="color:var(--fg-muted);text-align:center;grid-column:1/-1;">Could not load repos.</p>';
        });
      // Smooth scroll for nav links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          const href = this.getAttribute("href");
          if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        });
      });