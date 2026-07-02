(function () {
  const portfolio = {
    background: "WebsiteBACKGROUND.png",
    layout: {
      navHeight: 116.40001678466797,
      contentWidth: 1180,
      contentHeight: 520,
      contactWidth: 280,
      contactHeight: 72,
    },
    activeSectionId: "about-me",
    sections: [
      {
        id: "about-me",
        title: "About me",
        blocks: [
          {
            id: "block-about-title",
            type: "text",
            title: "About me",
            text: "I live in Culver City California. I make Music Compositions for various forms of media (Games/Film/YouTube). Check out my compositions in the \"Music Composition\" tab. Or explore the games I have created (Indie) in the Video Games tab.",
            url: "",
            label: "",
            width: 520,
            height: 210,
          },
        ],
      },
      {
        id: "music-compositions",
        title: "Music Compositions",
        blocks: [
          {
            id: "block-music-intro",
            type: "text",
            title: "Music Compositions",
            text: "Original Compositions written by me.",
            url: "",
            label: "",
            width: 420,
            height: 180,
          },
          {
            id: "block-mr40lwff-t8kc5",
            type: "link",
            title: "Poetic Exploration Series",
            text: "7 Compositions from July 2026",
            url: "https://www.youtube.com/playlist?list=PLXVz9eqVZtNo",
            label: "Poetic Exploration",
            width: 360,
            height: 180,
          },
        ],
      },
      {
        id: "video-games",
        title: "Video Games",
        blocks: [
          {
            id: "block-games-intro",
            type: "text",
            title: "Video Games",
            text: "Coming Soon...",
            url: "",
            label: "",
            width: 420,
            height: 180,
          },
        ],
      },
    ],
    contact: {
      name: "Bartholomew Salvaterra",
      email: "Email - BartholomewSalvaterra@gmail.com",
      social: "",
      message: "",
    },
  };

  let activeSectionId = portfolio.activeSectionId;
  let contactOpen = false;

  const sectionNav = document.getElementById("sectionNav");
  const contentStage = document.getElementById("contentStage");
  const contactBin = document.getElementById("contactBin");
  const contactToggle = document.getElementById("contactToggle");
  const contactDisplay = document.getElementById("contactDisplay");

  applyLayout();
  renderNav();
  renderCurrentSection();
  renderContact();

  contactToggle.addEventListener("click", () => {
    contactOpen = !contactOpen;
    renderContact();
  });

  function applyLayout() {
    document.documentElement.style.setProperty("--nav-height", `${portfolio.layout.navHeight}px`);
    document.documentElement.style.setProperty("--content-width", `${portfolio.layout.contentWidth}px`);
    document.documentElement.style.setProperty("--content-height", `${portfolio.layout.contentHeight}px`);
    document.documentElement.style.setProperty("--contact-width", `${portfolio.layout.contactWidth}px`);
    document.documentElement.style.setProperty("--contact-height", `${portfolio.layout.contactHeight}px`);
  }

  function renderNav() {
    sectionNav.innerHTML = "";
    portfolio.sections.forEach((section) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `section-tab${section.id === activeSectionId ? " active" : ""}`;
      button.textContent = section.title;
      button.addEventListener("click", () => {
        activeSectionId = section.id;
        renderNav();
        renderCurrentSection();
      });
      sectionNav.appendChild(button);
    });
  }

  function renderCurrentSection() {
    const section = getActiveSection();
    contentStage.innerHTML = "";
    section.blocks.forEach((block) => {
      contentStage.appendChild(renderBlock(block));
    });
  }

  function renderBlock(block) {
    const card = document.createElement("article");
    card.className = "content-card";
    card.style.width = `${block.width}px`;
    card.style.minHeight = `${block.height}px`;

    if (block.type === "image") {
      const title = block.title ? `<h2>${escapeHtml(block.title)}</h2>` : "";
      const image = block.url
        ? `<img src="${escapeAttribute(block.url)}" alt="${escapeAttribute(block.title || "Portfolio image")}">`
        : "";
      card.innerHTML = `${title}${image}`;
      return card;
    }

    if (block.type === "link") {
      const label = block.label || block.title || block.url || "Untitled link";
      const title = block.title ? `<h2>${escapeHtml(block.title)}</h2>` : "";
      const link = block.url
        ? `<p><a href="${escapeAttribute(block.url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a></p>`
        : "";
      const text = block.text ? `<p>${escapeHtml(block.text)}</p>` : "";
      card.innerHTML = `${title}${link}${text}`;
      return card;
    }

    const title = block.title ? `<h1>${escapeHtml(block.title)}</h1>` : "";
    card.innerHTML = `${title}<p>${escapeHtml(block.text || "")}</p>`;
    return card;
  }

  function renderContact() {
    contactBin.classList.toggle("open", contactOpen);
    contactToggle.setAttribute("aria-expanded", String(contactOpen));
    contactDisplay.innerHTML = `
      <strong>${escapeHtml(portfolio.contact.name)}</strong>
      ${portfolio.contact.email ? `<span>${escapeHtml(portfolio.contact.email)}</span>` : ""}
      ${portfolio.contact.social ? `<span>${escapeHtml(portfolio.contact.social)}</span>` : ""}
      ${portfolio.contact.message ? `<span>${escapeHtml(portfolio.contact.message)}</span>` : ""}
    `;
  }

  function getActiveSection() {
    return portfolio.sections.find((section) => section.id === activeSectionId) || portfolio.sections[0];
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replace(/`/g, "&#096;");
  }
})();
