const internships = [
  {
    id: "junior-product-designer",
    company: "Northstar Studio",
    initials: "N",
    logo: "logo-green",
    companyMeta: "Small team · Consumer apps",
    title: "Junior Product Designer",
    domain: "Design",
    description: "Help make everyday digital experiences feel a little more human, from early sketches to polished prototypes.",
    tags: ["Figma", "Prototyping", "User research"],
    location: "Remote",
    arrangement: "Paid · 12 weeks",
    details: "Work alongside two product designers, join weekly research sessions, and bring one small feature from first sketch to handoff. Great for someone building their first portfolio."
  },
  {
    id: "frontend-engineering-intern",
    company: "Common Thread",
    initials: "C",
    logo: "logo-lavender",
    companyMeta: "Series A · Collaboration tools",
    title: "Frontend Engineering Intern",
    domain: "Engineering",
    description: "Build useful, accessible features with a friendly engineering team that likes to teach as much as ship.",
    tags: ["JavaScript", "HTML & CSS", "Accessibility"],
    location: "New York, NY",
    arrangement: "Paid · 10 weeks",
    details: "Pair with an engineer mentor, contribute to customer-facing product work, and learn how a feature moves from a pull request to production. In-office two days per week."
  },
  {
    id: "data-analyst-intern",
    company: "Fieldnotes",
    initials: "F",
    logo: "logo-peach",
    companyMeta: "Climate tech · 24 people",
    title: "Data Analyst Intern",
    domain: "Data",
    description: "Turn messy questions into clear insights and help teams understand the impact of their climate work.",
    tags: ["SQL", "Data storytelling", "Spreadsheets"],
    location: "Remote",
    arrangement: "Paid · 12 weeks",
    details: "Explore real product and impact datasets, share a short insight each week, and get support from an analyst mentor. Some experience with SQL or spreadsheets is helpful."
  },
  {
    id: "brand-marketing-intern",
    company: "Sunday Supply",
    initials: "S",
    logo: "logo-blue",
    companyMeta: "Independent · Food & drink",
    title: "Brand Marketing Intern",
    domain: "Marketing",
    description: "Help a bright, curious brand tell its story through thoughtful campaigns, community, and good ideas.",
    tags: ["Writing", "Social media", "Creative"],
    location: "Austin, TX",
    arrangement: "Paid · 8 weeks",
    details: "Pitch campaign ideas, help plan social content, and learn how a small marketing team works across creative, community, and partnerships. Hybrid schedule with a dedicated mentor."
  },
  {
    id: "associate-product-intern",
    company: "Orbit Health",
    initials: "O",
    logo: "logo-lavender",
    companyMeta: "Digital health · 60 people",
    title: "Associate Product Intern",
    domain: "Product",
    description: "Learn how a product team finds the right problems to solve and makes care easier to navigate.",
    tags: ["Product thinking", "Research", "Communication"],
    location: "Boston, MA",
    arrangement: "Paid · 12 weeks",
    details: "Join discovery interviews, help organize customer feedback, and collaborate on a small product improvement from problem to launch. No previous internship required."
  },
  {
    id: "visual-design-intern",
    company: "Goodside",
    initials: "G",
    logo: "logo-green",
    companyMeta: "Creative tools · 18 people",
    title: "Visual Design Intern",
    domain: "Design",
    description: "Bring fresh eyes to a playful design system and create visuals that make useful tools feel delightful.",
    tags: ["Visual design", "Illustration", "Figma"],
    location: "Remote",
    arrangement: "Paid · 10 weeks",
    details: "Create campaign assets, contribute to the team's component library, and share work in weekly critiques. A portfolio with class or personal projects is welcome."
  },
  {
    id: "software-engineering-intern",
    company: "Brightworks",
    initials: "B",
    logo: "logo-blue",
    companyMeta: "Education tech · 35 people",
    title: "Software Engineering Intern",
    domain: "Engineering",
    description: "Make learning tools more welcoming while growing your craft on a supportive, practical team.",
    tags: ["TypeScript", "Web apps", "Testing"],
    location: "Chicago, IL",
    arrangement: "Paid · 12 weeks",
    details: "Work on a scoped feature with a dedicated buddy, practice writing tests, and take part in code reviews designed for learning. Hybrid, with flexible core hours."
  },
  {
    id: "growth-marketing-intern",
    company: "Morrow",
    initials: "M",
    logo: "logo-peach",
    companyMeta: "Wellness · Seed stage",
    title: "Growth Marketing Intern",
    domain: "Marketing",
    description: "Run small experiments, learn what resonates, and help more people discover a calmer way to plan.",
    tags: ["Research", "Analytics", "Copywriting"],
    location: "Remote",
    arrangement: "Paid · 8 weeks",
    details: "Support audience research and lightweight campaign experiments, then share what you learn with the team. You'll have a marketing mentor and clear weekly goals."
  }
];

const grid = document.querySelector("#internship-grid");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const domainSelect = document.querySelector("#domain-select");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const errorState = document.querySelector("#error-state");
const savedCount = document.querySelector("#saved-count");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const savedIds = new Set();
let activeDomain = "all";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderCard(internship) {
  const isSaved = savedIds.has(internship.id);
  const detailsId = `details-${internship.id}`;
  const tags = internship.tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("");

  return `
    <article class="internship-card">
      <div class="card-top">
        <span class="company-logo ${escapeHTML(internship.logo)}" aria-hidden="true">${escapeHTML(internship.initials)}</span>
        <div>
          <p class="company-name">${escapeHTML(internship.company)}</p>
          <p class="company-meta">${escapeHTML(internship.companyMeta)}</p>
        </div>
        <button class="save-button" type="button" data-save="${escapeHTML(internship.id)}" aria-label="${isSaved ? "Remove" : "Save"} ${escapeHTML(internship.title)} at ${escapeHTML(internship.company)}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <h3 class="card-title">${escapeHTML(internship.title)}</h3>
      <p class="card-description">${escapeHTML(internship.description)}</p>
      <div class="tag-list" aria-label="Skills and focus areas">${tags}</div>
      <div class="card-bottom">
        <div class="role-location">
          <span><b aria-hidden="true">⌖</b>${escapeHTML(internship.location)}</span>
          <span><b aria-hidden="true">◷</b>${escapeHTML(internship.arrangement)}</span>
        </div>
        <button class="details-button" type="button" aria-expanded="false" aria-controls="${detailsId}">Role details <span aria-hidden="true">+</span></button>
      </div>
      <div class="card-details" id="${detailsId}" hidden><p>${escapeHTML(internship.details)}</p></div>
    </article>`;
}

function updateResults() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = internships.filter((internship) => {
    const matchesDomain = activeDomain === "all" || internship.domain === activeDomain;
    const searchableText = [
      internship.title,
      internship.company,
      internship.domain,
      internship.description,
      internship.location,
      internship.arrangement,
      ...internship.tags
    ].join(" ").toLowerCase();
    return matchesDomain && searchableText.includes(query);
  });

  grid.innerHTML = matches.map(renderCard).join("");
  grid.hidden = matches.length === 0;
  emptyState.hidden = matches.length > 0;
  errorState.hidden = true;
  resultsCount.textContent = `${matches.length} ${matches.length === 1 ? "role" : "roles"} to explore`;
  grid.setAttribute("aria-busy", "false");
}

function showError() {
  grid.innerHTML = "";
  grid.hidden = true;
  emptyState.hidden = true;
  errorState.hidden = false;
  resultsCount.textContent = "";
  grid.setAttribute("aria-busy", "false");
}

function loadResults() {
  grid.setAttribute("aria-busy", "true");
  try {
    if (!Array.isArray(internships) || internships.some((role) => !role.id || !role.title || !role.company)) {
      throw new Error("Internship data is incomplete.");
    }
    updateResults();
  } catch (error) {
    console.error("Unable to display internship listings:", error);
    showError();
  }
}

function setDomain(domain) {
  activeDomain = domain;
  domainSelect.value = domain;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.domain === domain;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  loadResults();
}

function updateSavedCount() {
  const count = savedIds.size;
  savedCount.textContent = String(count);
  savedCount.setAttribute("aria-label", `${count} saved ${count === 1 ? "internship" : "internships"}`);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadResults();
});

searchInput.addEventListener("input", loadResults);
domainSelect.addEventListener("change", () => setDomain(domainSelect.value));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setDomain(button.dataset.domain));
});

grid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const id = saveButton.dataset.save;
    if (savedIds.has(id)) {
      savedIds.delete(id);
    } else {
      savedIds.add(id);
    }
    updateSavedCount();
    loadResults();
    return;
  }

  const detailsButton = event.target.closest(".details-button");
  if (detailsButton) {
    const details = document.getElementById(detailsButton.getAttribute("aria-controls"));
    const isExpanded = detailsButton.getAttribute("aria-expanded") === "true";
    detailsButton.setAttribute("aria-expanded", String(!isExpanded));
    details.hidden = isExpanded;
  }
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  setDomain("all");
  searchInput.focus();
});

document.querySelector("#retry-load").addEventListener("click", loadResults);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey) {
    const target = event.target;
    const isTyping = target instanceof HTMLElement
      && (target.isContentEditable || ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName));
    if (!isTyping) {
      event.preventDefault();
      searchInput.focus();
    }
  }
});

document.querySelector("#role-total").textContent = `Explore ${internships.length} sample roles`;
loadResults();
