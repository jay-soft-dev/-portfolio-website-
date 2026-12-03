const PROJECTS = [
  {
    category: "live",
    badge: "Industrial Operations",
    meta: "ExcelJS • Tesseract.js",
    title: "Mould PM Plan — ToolSync PM",
    description:
      "Preventive maintenance planning & tracking platform across 70+ injection moulding tools featuring [P], [A], and [PIC] sub-grids, bulk text & OCR schedule import, JSON backup/restore, and Excel export with embedded photos.",
    tags: ["HTML5", "Tailwind CSS", "JavaScript"],
    links: [
      { label: "Live Demo ↗", url: "https://mould-main89.vercel.app/frontpage.html", primary: true },
      { label: "GitHub ↗", url: "https://github.com/jay-soft-dev", primary: false }
    ]
  },
  {
    category: "live",
    badge: "Editorial CMS",
    meta: "Publishing Workflow",
    title: "News Editorial & Punya Nagari CMS",
    description:
      "Editorial content management dashboard and newsroom layout platform with structured story workflow states, section organization, and print-fit layout planning.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    links: [
      { label: "Editorial CMS ↗", url: "https://news-editorial-content-management-s.vercel.app/index.html", primary: true },
      { label: "Newsroom Live ↗", url: "https://punya-nagari-news-pepar-website.vercel.app/", primary: false }
    ]
  },
  {
    category: "live",
    badge: "Productivity Tool",
    meta: "ATS Optimized",
    title: "ATS-Friendly Resume Editor",
    description:
      "Web-based resume builder and live editor engineered for clean ATS parsing, balanced section hierarchy, and instant customization.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    links: [
      { label: "Live Demo ↗", url: "https://resume-editor-weld-three.vercel.app/", primary: true },
      { label: "Source Code ↗", url: "https://github.com/jay-soft-dev/resume-editor-", primary: false }
    ]
  },
  {
    category: "live",
    badge: "Cloud Web App",
    meta: "Firebase Auth",
    title: "Notes Savior — Student Workspace",
    description:
      "Student notes organizer featuring user authentication, responsive drawer navigation, and persistent cloud storage for academic notes.",
    tags: ["JavaScript", "Firebase", "Vercel"],
    links: [
      { label: "Live Demo ↗", url: "https://student-notes-save-web.vercel.app/", primary: true },
      { label: "Source Code ↗", url: "https://github.com/jay-soft-dev/STUDENT-NOTES-SAVE-WEB-", primary: false }
    ]
  },
  {
    category: "systems",
    badge: "Core Logic / C",
    meta: "File Handling",
    title: "Smart Challan Engine",
    description:
      "Automated digital challan generation, penalty calculation, and persistent record tracking system built with structured file handling.",
    tags: ["C", "File I/O", "Logic"],
    links: [
      { label: "Source Code ↗", url: "https://github.com/jay-soft-dev/SMART-CHALLAN-ENGINE-", primary: true }
    ]
  },
  {
    category: "systems",
    badge: "Transit Utility",
    meta: "Route & Connectivity",
    title: "Metro Route Checker",
    description:
      "Transit utility helping commuters check metro station connectivity and find efficient route paths.",
    tags: ["Logic", "Routing", "Web"],
    links: [
      { label: "Source Code ↗", url: "https://github.com/jay-soft-dev/METRO-ROUTE-CHECKER", primary: true }
    ]
  }
];

const STACK = [
  { area: "Frontend", name: "React.js" },
  { area: "Backend", name: "Node.js / Express" },
  { area: "Languages", name: "JavaScript / HTML5" },
  { area: "Database & Auth", name: "Firebase / SQL" },
  { area: "Core & DSA", name: "C / C++ (STL)" },
  { area: "UI & Styling", name: "CSS3 / Tailwind CSS" },
  { area: "Cloud & Deploy", name: "AWS / Vercel" },
  { area: "Version Control", name: "Git & GitHub" }
];

const CERTIFICATIONS = [
  {
    issuerTag: "AWS Academy",
    meta: "20 Hours",
    title: "Cloud Foundations",
    description: "Core cloud computing concepts, global infrastructure, architecture, and security fundamentals.",
    org: "Amazon Web Services",
    verifyUrl: "https://www.credly.com/go/4hpiCFuu"
  },
  {
    issuerTag: "AWS Academy",
    meta: "12 Hours",
    title: "Generative AI Foundations",
    description: "Foundational models, prompt workflows, and generative AI concepts on AWS.",
    org: "Amazon Web Services",
    verifyUrl: "https://www.credly.com/badges/ea24ae41-c66f-4397-b088-dcf92f20c378"
  },
  {
    issuerTag: "AWS Academy",
    meta: "ML Track",
    title: "Machine Learning Foundations",
    description: "Machine learning workflow, data preparation, model evaluation, and practical ML concepts.",
    org: "Amazon Web Services",
    fileBase: "AWS Academy ML Foundations"
  },
  {
    issuerTag: "Deloitte / Forage",
    meta: "Simulation",
    title: "Data Analytics Simulation",
    description: "Exploratory data analysis, risk profiling, data-driven strategy, and reporting.",
    org: "Deloitte",
    fileBase: "DATA ANALYSIS CERTIFICATE (DELOITTE)"
  },
  {
    issuerTag: "Mastercard / Forage",
    meta: "Simulation",
    title: "Cybersecurity Simulation",
    description: "Security awareness simulation design, response analysis, and risk mitigation workflows.",
    org: "Mastercard",
    fileBase: "Cybersecurity Job Simulation certificate"
  },
  {
    issuerTag: "CommBank / Forage",
    meta: "Simulation",
    title: "GenAI Job Simulation",
    description: "Data extraction, analysis workflows, and building generative AI solutions.",
    org: "Commonwealth Bank",
    fileBase: "Gen AI certificate"
  },
  {
    issuerTag: "Amity University",
    meta: "AI Track",
    title: "Certificate in Basics of AI",
    description: "Core artificial intelligence foundations, problem-solving concepts, and applied AI overview.",
    org: "Amity University Online",
    fileBase: "Basics of AI Certificate"
  },
  {
    issuerTag: "Amity University",
    meta: "Analytics",
    title: "Certificate in Advanced Excel",
    description: "Structured data handling, formulas, reporting sheets, and spreadsheet analysis.",
    org: "Amity University Online",
    fileBase: "Advanced Excel Certificate"
  },
  {
    issuerTag: "Amity University",
    meta: "2 Certificates",
    title: "Strategic HRM & Leadership",
    description: "Strategic Human Resource Management and Leadership & Motivation in Organization.",
    org: "Amity University Online",
    fileBase: "Strategic HRM and Leadership"
  }
];

function escapeHTML(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="glass-card rounded-3xl p-7 flex flex-col justify-between space-y-6 transition-all duration-300">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
              ${escapeHTML(project.badge)}
            </span>
            <span class="font-mono text-[11px] text-slate-500">${escapeHTML(project.meta)}</span>
          </div>
          <h3 class="text-xl font-bold text-white">${escapeHTML(project.title)}</h3>
          <p class="text-slate-400 text-sm leading-relaxed">${escapeHTML(project.description)}</p>
          <div class="flex flex-wrap gap-2 pt-1">
            ${project.tags
              .map(
                (t) =>
                  `<span class="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">${escapeHTML(t)}</span>`
              )
              .join("")}
          </div>
        </div>
        <div class="pt-4 border-t border-white/10 flex items-center flex-wrap gap-5">
          ${project.links
            .map(
              (link) => `
              <a
                href="${escapeHTML(link.url)}"
                target="_blank"
                rel="noreferrer"
                class="${
                  link.primary
                    ? "text-xs font-bold text-sky-400 hover:text-sky-300"
                    : "font-mono text-xs text-slate-400 hover:text-white"
                } inline-flex items-center gap-1"
              >
                ${escapeHTML(link.label)}
              </a>
            `
            )
            .join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function renderStack() {
  const grid = document.getElementById("stackGrid");
  grid.innerHTML = STACK.map(
    (item) => `
    <div class="glass-card rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1">
      <div class="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">${escapeHTML(item.area)}</div>
      <div class="font-bold text-slate-100">${escapeHTML(item.name)}</div>
    </div>
  `
  ).join("");
}

function renderCertifications() {
  const grid = document.getElementById("certGrid");
  grid.innerHTML = CERTIFICATIONS.map((cert, idx) => {
    const actionHtml = cert.verifyUrl
      ? `<a href="${escapeHTML(cert.verifyUrl)}" target="_blank" rel="noreferrer" class="text-xs font-bold text-sky-400 hover:underline">Verify Credly ↗</a>`
      : `<button data-cert-index="${idx}" class="cert-preview-btn text-xs font-bold text-slate-300 hover:text-sky-400 transition-colors">View Certificate 🔍</button>`;

    return `
      <div class="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-4 transition-all duration-300">
        <div class="space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-sky-300 border border-white/10">
              ${escapeHTML(cert.issuerTag)}
            </span>
            <span class="text-xs font-mono text-slate-500">${escapeHTML(cert.meta)}</span>
          </div>
          <h3 class="text-lg font-bold text-white">${escapeHTML(cert.title)}</h3>
          <p class="text-xs text-slate-400 leading-relaxed">${escapeHTML(cert.description)}</p>
        </div>
        <div class="pt-3 border-t border-white/10 flex items-center justify-between">
          <span class="text-[11px] font-mono text-slate-500">${escapeHTML(cert.org)}</span>
          ${actionHtml}
        </div>
      </div>
    `;
  }).join("");
}

function openCertModal(cert) {
  const modal = document.getElementById("certModal");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");

  titleEl.textContent = cert.title;
  const imgSrc = encodeURI(`${cert.fileBase}.png`);
  const pdfSrc = encodeURI(`${cert.fileBase}.pdf`);

  bodyEl.innerHTML = "";
  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = cert.title;
  img.className = "max-w-full max-h-full object-contain";
  img.onerror = () => {
    bodyEl.innerHTML = `<iframe src="${pdfSrc}" class="w-full h-full border-none"></iframe>`;
  };
  bodyEl.appendChild(img);

  modal.classList.remove("hidden");
}

function closeCertModal() {
  const modal = document.getElementById("certModal");
  const bodyEl = document.getElementById("modalBody");
  modal.classList.add("hidden");
  bodyEl.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderStack();
  renderCertifications();

  document.querySelectorAll("#projectFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#projectFilters .filter-btn").forEach((b) => {
        b.classList.remove("active", "bg-sky-400", "text-slate-950", "font-bold");
        b.classList.add("text-slate-400", "font-semibold");
      });
      btn.classList.add("active", "bg-sky-400", "text-slate-950", "font-bold");
      btn.classList.remove("text-slate-400", "font-semibold");
      renderProjects(btn.dataset.filter);
    });
  });

  document.getElementById("certGrid").addEventListener("click", (e) => {
    const trigger = e.target.closest(".cert-preview-btn");
    if (!trigger) return;
    const cert = CERTIFICATIONS[Number(trigger.dataset.certIndex)];
    if (cert) openCertModal(cert);
  });

  document.getElementById("closeModalX").addEventListener("click", closeCertModal);
  document.getElementById("closeModalBtn").addEventListener("click", closeCertModal);
  document.getElementById("certModal").addEventListener("click", (e) => {
    if (e.target.id === "certModal") closeCertModal();
  });
});