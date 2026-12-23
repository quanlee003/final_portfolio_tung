(() => {
  const D = window.PORTFOLIO_DATA;
  const byId = (id) => document.getElementById(id);
  let lang = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "vi";
  const t = (value) => typeof value === "string" ? value : value[lang] || value.vi;

  const copy = {
    vi: {
      title: "CV Diễn viên — Trần Hoàng Tùng",
      back: "← Portfolio",
      print: "In / Lưu PDF",
      switchLang: "Chuyển sang tiếng Anh",
      overline: "DIỄN VIÊN ĐIỆN ẢNH / HÀ NỘI · 2026",
      tagline: "Tuổi vào vai 14–30 · Phản diện ngầm & Tưng tửng",
      snapshot: "THÔNG SỐ CASTING",
      base: "HÀ NỘI · VIỆT NAM",
      stats: [
        ["Năm sinh", "2003"],
        ["Tuổi vào vai", "14–30"],
        ["Chiều cao / Cân nặng", "180 cm / 57 kg"],
        ["Tóc / Mắt", "Đen ngả nâu / Nâu"],
        ["Cỡ giày", "42"],
        ["Dáng mặt", "Rectangle"]
      ],
      films: "VAI DIỄN.",
      filmType: "PHIM NGẮN · 2026",
      languages: "CHẤT GIỌNG",
      outside: "NGOÀI KHUNG HÌNH",
      sports: "Thể thao & vận động",
      creative: "Tự viết, quay và dựng tiểu phẩm hài cùng MV DIY.",
      contact: "BOOK TÙNG CHO CẢNH TIẾP THEO →"
    },
    en: {
      title: "Actor Resume — Tran Hoang Tung",
      back: "← Portfolio",
      print: "Print / Save PDF",
      switchLang: "Switch to Vietnamese",
      overline: "FILM ACTOR / HANOI · 2026",
      tagline: "Playing Age 14–30 · Quiet Antagonist & Comedy",
      snapshot: "CASTING SNAPSHOT",
      base: "HANOI · VIETNAM",
      stats: [
        ["Born", "2003"],
        ["Playing age", "14–30"],
        ["Height / Weight", "180 cm / 57 kg"],
        ["Hair / Eyes", "Dark brown / Brown"],
        ["Shoe size", "EU 42"],
        ["Face shape", "Rectangle"]
      ],
      films: "SCREEN CREDITS.",
      filmType: "SHORT FILMS · 2026",
      languages: "VOICE & ACCENTS",
      outside: "OFF CAMERA",
      sports: "Sports & movement",
      creative: "Writes, shoots and edits comedy skits and DIY music visuals.",
      contact: "CAST TUNG IN YOUR NEXT SCENE →"
    }
  };

  function renderCv() {
    const c = copy[lang];
    document.documentElement.lang = lang;
    document.title = c.title;
    byId("cv-back").href = `index.html?lang=${lang}`;
    byId("cv-back").textContent = c.back;
    byId("cv-print").textContent = c.print;
    byId("cv-lang").setAttribute("aria-label", c.switchLang);
    document.querySelectorAll("[data-lang]").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.lang === lang);
    });

    byId("cv-overline").textContent = c.overline;
    byId("cv-tagline").textContent = c.tagline;
    byId("cv-available").textContent = D.ui[lang].slateReady;
    byId("h-snapshot").textContent = c.snapshot;
    byId("cv-base").textContent = c.base;
    byId("h-films").textContent = `${D.films.length} ${c.films}`;
    byId("cv-film-type").textContent = c.filmType;
    byId("h-lang").textContent = c.languages;
    byId("h-skills").textContent = c.outside;
    byId("l-sports").textContent = c.sports;
    byId("cv-sports").textContent = D.skills.sports[lang].join(" · ");
    byId("l-creative").textContent = D.npcLab.title[lang];
    byId("cv-creative").textContent = c.creative;
    byId("cv-contact-call").textContent = c.contact;

    byId("cv-stats").replaceChildren(...c.stats.map(([label, value]) => {
      const item = document.createElement("div");
      const key = document.createElement("small");
      key.textContent = label;
      const val = document.createElement("strong");
      val.textContent = value;
      item.append(key, val);
      return item;
    }));

    byId("cv-films").replaceChildren(...D.films.map((film) => {
      const row = document.createElement("article");
      row.className = "credit";
      const title = document.createElement("h3");
      title.textContent = t(film.title);
      const role = document.createElement("div");
      role.className = "credit-role";
      const roleName = document.createElement("strong");
      roleName.textContent = t(film.role) || t(film.billing);
      const billing = document.createElement("span");
      billing.className = "credit-meta";
      billing.textContent = t(film.role) ? t(film.billing) : "";
      role.append(roleName, billing);
      if (film.director) {
        const director = document.createElement("span");
        director.className = "credit-meta";
        director.textContent = `${lang === "vi" ? "Đạo diễn" : "Director"}: ${film.director}`;
        role.append(director);
      }
      const mood = document.createElement("span");
      mood.className = "credit-mood";
      mood.textContent = t(film.typeTag);
      row.append(title, role, mood);
      return row;
    }));

    byId("cv-langs").replaceChildren(...D.skills.languages.map((item) => {
      const li = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = t(item.name);
      const level = document.createElement("span");
      level.textContent = ` · ${t(item.level)}`;
      li.append(name, level);
      return li;
    }));

    const phone = byId("cv-phone");
    phone.href = D.contact.phoneHref;
    phone.textContent = D.contact.phoneDisplay;
    const email = byId("cv-email");
    email.href = `mailto:${D.contact.email}`;
    email.textContent = D.contact.email;
    const facebook = byId("cv-facebook");
    facebook.href = D.contact.facebook;
    facebook.textContent = "@notreallytung";
  }

  byId("cv-lang").addEventListener("click", () => {
    lang = lang === "vi" ? "en" : "vi";
    renderCv();
  });
  byId("cv-print").addEventListener("click", () => window.print());
  renderCv();
})();
