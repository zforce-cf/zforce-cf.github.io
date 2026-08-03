const siteConfig = {
  whatsappNumber: "5547992011668",
  whatsappMessage: "Olá! Quero conhecer a ZFORCE e agendar uma aula experimental.",
  instagramUrl: "https://www.instagram.com/zforce_cf",
  mapsUrl: "https://maps.app.goo.gl/T2kc2B1KucH5aNNv7",
  address: "R. Marquês de Olinda, 555 - Santo Antônio, Joinville - SC, 89218-252",
  phoneDisplay: "(47) 99201-1668",
  phoneHref: "+5547992011668",
  schedules: [
    {
      label: "Segunda",
      shortLabel: "Seg",
      times: [
        "05:30 • 06:30",
        "07:00 • 08:00",
        "08:00 • 09:00 — FUNCIONAL",
        "09:00 • 10:00",
        "12:00 • 13:00",
        "16:30 • 17:30",
        "17:30 • 18:30",
        "18:30 • 19:30",
        "19:30 • 20:30",
        "20:30 • 21:30",
      ],
    },
    {
      label: "Terça",
      shortLabel: "Ter",
      times: [
        "05:30 • 06:30",
        "07:00 • 08:00",
        "09:00 • 10:00",
        "16:30 • 17:30",
        "17:30 • 18:30",
        "18:30 • 19:30",
        "19:30 • 20:30",
        "20:30 • 21:30",
      ],
    },
    {
      label: "Quarta",
      shortLabel: "Qua",
      times: [
        "05:30 • 06:30",
        "07:00 • 08:00",
        "08:00 • 09:00 — FUNCIONAL",
        "09:00 • 10:00",
        "12:00 • 13:00",
        "16:30 • 17:30",
        "17:30 • 18:30",
        "18:30 • 19:30",
        "19:30 • 20:30",
        "20:30 • 21:30",
      ],
    },
    {
      label: "Quinta",
      shortLabel: "Qui",
      times: [
        "05:30 • 06:30",
        "07:00 • 08:00",
        "09:00 • 10:00",
        "16:30 • 17:30",
        "17:30 • 18:30",
        "18:30 • 19:30",
        "19:30 • 20:30",
        "20:30 • 21:30",
      ],
    },
    {
      label: "Sexta",
      shortLabel: "Sex",
      times: [
        "05:30 • 06:30",
        "07:00 • 08:00",
        "08:00 • 09:00 — FUNCIONAL",
        "09:00 • 10:00",
        "12:00 • 13:00",
        "16:30 • 17:30",
        "17:30 • 18:30",
        "18:30 • 19:30",
        "19:30 • 20:30",
      ],
    },
    {
      label: "Sábado",
      shortLabel: "Sáb",
      times: ["06:00 • 07:00", "08:00 • 09:00", "09:00 • 10:00"],
    },
    {
      label: "Domingo",
      shortLabel: "Dom",
      times: ["08:00 • 09:00", "09:00 • 10:00"],
    },
  ],
  coaches: [],
  administrativeTeam: [],
};

const placeholderTeam = [
  { name: "NOME PENDENTE", role: "Coach", kind: "coach" },
  { name: "NOME PENDENTE", role: "Coach", kind: "coach" },
  { name: "NOME PENDENTE", role: "Coach", kind: "coach" },
  { name: "NOME PENDENTE", role: "Função pendente", kind: "administrative" },
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function readIntroState() {
  try {
    return sessionStorage.getItem("zforce-intro-seen") === "true";
  } catch {
    return false;
  }
}

function saveIntroState() {
  try {
    sessionStorage.setItem("zforce-intro-seen", "true");
  } catch {
    // Some browsers restrict session storage for pages opened through file://.
  }
}

const hasSeenIntro = readIntroState();

if (reducedMotion || hasSeenIntro) {
  document.body.classList.add("is-ready", "is-intro-skipped");
} else {
  window.setTimeout(() => {
    document.body.classList.add("is-ready");
    saveIntroState();
  }, 2000);
}

function buildExternalLinks() {
  const encodedMessage = encodeURIComponent(siteConfig.whatsappMessage);
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`
    : "";

  const targets = {
    whatsapp: whatsappUrl,
    instagram: siteConfig.instagramUrl,
    maps: siteConfig.mapsUrl,
  };

  document.querySelectorAll("[data-external]").forEach((link) => {
    const url = targets[link.dataset.external];

    if (!url) {
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("title", "Link pendente de configuração");
      link.addEventListener("click", (event) => event.preventDefault());
      return;
    }

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
  });

  document.querySelectorAll('[data-pending="whatsapp"]').forEach((note) => {
    note.hidden = Boolean(whatsappUrl);
  });
}

function renderTeam() {
  const team = [...siteConfig.coaches, ...siteConfig.administrativeTeam];
  const members = team.length ? team : placeholderTeam;
  const list = document.querySelector("[data-team-list]");

  list.innerHTML = members
    .map(
      (member) => `
        <article class="team-card">
          <div class="team-card__photo" role="img" aria-label="Foto de ${member.name} pendente">
            FOTO PENDENTE
          </div>
          <div class="team-card__copy">
            <strong>${member.name}</strong>
            <span>${member.role}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSchedules() {
  const list = document.querySelector("[data-schedule-list]");

  if (!siteConfig.schedules.length) {
    list.innerHTML = `
      <div class="schedule-row">
        <span>Horários reais</span>
        <strong>PENDENTES</strong>
      </div>
    `;
    return;
  }

  const scheduleTimes = ["05:30", "06:00", "07:00", "08:00", "09:00", "12:00", "16:30", "17:30", "18:30", "19:30", "20:30"];
  const classAt = (schedule, time) => {
    const classSlot = schedule.times.find((slot) => slot.startsWith(`${time} •`));

    if (!classSlot) {
      return "";
    }

    return classSlot.includes("FUNCIONAL") ? "FUNCIONAL" : "CROSS TRAINING";
  };

  list.innerHTML = `
    <div class="schedule-matrix">
      <div class="schedule-legend" aria-label="Legenda das modalidades">
        <span><i class="schedule-legend__swatch schedule-legend__swatch--training" aria-hidden="true"></i>CROSS TRAINING</span>
        <span><i class="schedule-legend__swatch schedule-legend__swatch--functional" aria-hidden="true"></i>FUNCIONAL</span>
      </div>

      <div class="schedule-table-scroll" tabindex="0" aria-label="Horários semanais; deslize horizontalmente para ver todos os dias">
        <table class="schedule-table">
          <caption>Grade semanal de horários da ZFORCE</caption>
          <thead>
            <tr>
              <th scope="col">HORÁRIO</th>
              ${siteConfig.schedules.map((schedule) => `<th scope="col">${schedule.shortLabel.toUpperCase()}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${scheduleTimes
              .map(
                (time) => `
                  <tr>
                    <th scope="row"><time>${time}</time></th>
                    ${siteConfig.schedules
                      .map((schedule) => {
                        const classType = classAt(schedule, time);
                        const className = classType === "FUNCIONAL" ? "functional" : "training";

                        return classType
                          ? `<td><span class="schedule-pill schedule-pill--${className}">${classType}</span></td>`
                          : `<td aria-label="${schedule.label}, ${time}: sem aula"></td>`;
                      })
                      .join("")}
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <p class="schedule-scroll-note">DESLIZE PARA VER TODOS OS DIAS</p>
    </div>
  `;
}

function renderAddress() {
  const address = document.querySelector("[data-address]");
  address.textContent = siteConfig.address || "Endereço completo pendente";

  const phone = document.querySelector("[data-phone]");
  phone.textContent = siteConfig.phoneDisplay;
  phone.href = `tel:${siteConfig.phoneHref}`;
  phone.setAttribute("aria-label", `Ligar para ZFORCE: ${siteConfig.phoneDisplay}`);
}

function initializeHeaderTransition() {
  const trigger = document.querySelector("[data-header-trigger]");
  const observer = new IntersectionObserver(
    ([entry]) => {
      document.body.classList.toggle("is-scrolled", !entry.isIntersecting);
    },
    { rootMargin: "-64px 0px 0px 0px", threshold: 0 },
  );

  observer.observe(trigger);
}

function initializeScrollSpy() {
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const visibleSections = new Map();

  function updateActiveNavigation() {
    const visibleByNavigation = new Map();

    visibleSections.forEach((ratio, section) => {
      const navigationKey = section.dataset.observe;
      const currentRatio = visibleByNavigation.get(navigationKey) || 0;
      visibleByNavigation.set(navigationKey, Math.max(currentRatio, ratio));
    });

    const activeEntry = [...visibleByNavigation.entries()]
      .filter(([, ratio]) => ratio > 0)
      .sort((a, b) => b[1] - a[1])[0];
    const active = activeEntry?.[0];

    navLinks.forEach((link) => {
      const isActive = link.dataset.nav === active;
      if (isActive) {
        link.setAttribute("aria-current", active);
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visibleSections.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      updateActiveNavigation();
    },
    {
      rootMargin: "-20% 0px -52% 0px",
      threshold: [0, 0.15, 0.35, 0.6],
    },
  );

  document.querySelectorAll("[data-observe]").forEach((section) => observer.observe(section));
}

buildExternalLinks();
renderTeam();
renderSchedules();
renderAddress();
initializeHeaderTransition();
initializeScrollSpy();
