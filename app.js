(() => {
  const DATA = window.PORTFOLIO_DATA;
  const HERO_FRAMES = DATA.heroPhotoSources.villain;
  const byId = (id) => document.getElementById(id);

  const urlParams = new URLSearchParams(window.location.search);
  const initialLang = urlParams.get("lang") === "en" ? "en" : "vi";

  const state = {
    lang: initialLang,
    mode: "comedy",
    slideIndex: 0,
    filmFrameIndex: {}
  };

  const t = (obj) => (typeof obj === "string" ? obj : obj[state.lang] || obj.vi);

  // Smooth Endless Filmstrip Carousel Engine
  const carousel = {
    current: 0,
    target: 0,
    slides: [],
    visibleSlots: 1,
    rafId: null,
    dragging: false,
    lastTs: 0,
    lastReadoutIdx: -1,
    stepX: 340,
    startX: 0,
    startTarget: 0,
    moved: false
  };

  function wrapOffset(diff, total) {
    let d = ((diff % total) + total) % total;
    if (d > total / 2) d -= total;
    return d;
  }

  function updateCarouselReadout(idx, force) {
    const total = HERO_FRAMES.length;
    const norm = ((Math.round(idx) % total) + total) % total;
    if (!force && norm === carousel.lastReadoutIdx) return;
    carousel.lastReadoutIdx = norm;
    state.slideIndex = norm;
  }

  let lastOverlayW = 0;
  let lastOverlayH = 0;

  function quadY(u, y0, y1) {
    return (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * y1 + u * u * y0;
  }

  function renderFilmstripOverlay() {
    const stage = byId("carousel-stage");
    const svg = byId("film-overlay");
    if (!stage || !svg) return;

    const W = stage.clientWidth;
    const H = stage.clientHeight;
    if (!W || !H) return;

    if (W !== lastOverlayW || H !== lastOverlayH) {
      lastOverlayW = W;
      lastOverlayH = H;

      const ctrlDip = H * 0.08; // Match the film gate clip in index.html.
      const rail = Math.round(H * 0.05);
      const sideCap = Math.max(10, Math.round(W * 0.008));

      const topInnerY0 = rail;
      const topInnerY1 = ctrlDip + rail;
      const botInnerY0 = H - rail;
      const botInnerY1 = H - ctrlDip - rail;

      const sq = Math.max(9, Math.round(rail * 0.38));
      const step = Math.max(16, Math.round(sq * 1.85));
      const count = Math.floor((W - sideCap * 2) / step);

      let sprockets = "";
      for (let i = 0; i < count; i++) {
        const x = sideCap + step * (i + 0.5);
        const u = x / W;
        const topCurveY = quadY(u, 0, ctrlDip);
        const botCurveY = quadY(u, H, H - ctrlDip);

        const topSlope = 2 * ctrlDip * (1 - 2 * u);
        const topAngle = (Math.atan2(topSlope, W) * 180) / Math.PI;
        const botAngle = -topAngle;

        const cyTop = topCurveY + rail * 0.5;
        const cyBot = botCurveY - rail * 0.5;

        const rx = (x - sq / 2).toFixed(1);
        const ryTop = (cyTop - sq / 2).toFixed(1);
        const ryBot = (cyBot - sq / 2).toFixed(1);

        sprockets += `<rect x="${rx}" y="${ryTop}" width="${sq}" height="${sq}" rx="1.6" fill="#EAEAE6" opacity="0.9" transform="rotate(${topAngle.toFixed(2)} ${x.toFixed(1)} ${cyTop.toFixed(1)})"/>`;
        sprockets += `<rect x="${rx}" y="${ryBot}" width="${sq}" height="${sq}" rx="1.6" fill="#EAEAE6" opacity="0.9" transform="rotate(${botAngle.toFixed(2)} ${x.toFixed(1)} ${cyBot.toFixed(1)})"/>`;
      }

      const topRailPath = `M 0,0 Q ${W / 2},${ctrlDip} ${W},0 L ${W},${topInnerY0} Q ${W / 2},${topInnerY1} 0,${topInnerY0} Z`;
      const botRailPath = `M 0,${botInnerY0} Q ${W / 2},${botInnerY1} ${W},${botInnerY0} L ${W},${H} Q ${W / 2},${H - ctrlDip} 0,${H} Z`;


      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.innerHTML = `
        <path d="${topRailPath}" fill="#050506"/>
        <path d="${botRailPath}" fill="#050506"/>
        <rect x="0" y="0" width="${sideCap}" height="${H}" fill="#050506"/>
        <rect x="${W - sideCap}" y="0" width="${sideCap}" height="${H}" fill="#050506"/>
        ${sprockets}
      `;
    }
  }

  function measureCarousel() {
    renderFilmstripOverlay();
    if (byId("hero-carousel").hidden) return;
    carousel.stepX = carousel.slides[0].getBoundingClientRect().width;
    carousel.visibleSlots = byId("carousel-stage").clientWidth / carousel.stepX;
  }

  function layoutCarousel() {
    const total = carousel.slides.length;
    if (!total || byId("hero-carousel").hidden) return;
    const stepX = carousel.stepX;

    carousel.slides.forEach((el, i) => {
      const d = wrapOffset(i - carousel.current, total);
      const abs = Math.abs(d);
      const x = d * stepX;
      const zIdx = Math.round(20 - abs * 2);

      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), 0, 0)`;
      // Wrap the portion crossing the edge on a wide screen. One physical
      // frame can occupy both edges when the whole set fits across the strip.
      const opposite = d > 0 ? d - total : d + total;
      if (Math.abs(opposite) < (carousel.visibleSlots + 1) / 2 - 0.001) {
        if (!el.echo) {
          el.echo = el.cloneNode(true);
          el.echo.setAttribute("aria-hidden", "true");
          el.echo.classList.add("film-echo");
          el.echo.addEventListener("click", () => el.click());
          el.after(el.echo);
        }
        el.echo.style.transform = `translate3d(calc(-50% + ${opposite * stepX}px), 0, 0)`;
      } else if (el.echo) {
        el.echo.remove();
        el.echo = null;
      }
      if (el.style.zIndex !== String(zIdx)) el.style.zIndex = String(zIdx);
      if (el.classList.contains("is-active") !== (abs < 0.35)) {
        el.classList.toggle("is-active", abs < 0.35);
      }
    });

  }

  function tickCarousel(ts) {
    if (coinInFlight || state.mode !== "villain" || document.hidden || !stripInView) {
      carousel.rafId = null;
      carousel.lastTs = 0;
      return;
    }
    const dt = carousel.lastTs ? Math.min(0.05, (ts - carousel.lastTs) / 1000) : 0.016;
    carousel.lastTs = ts;

    const autoDrift = !carousel.dragging && !reveal;
    if (autoDrift) {
      carousel.target += dt * 0.16; // Continuous endless leftward film drift
    }

    if (carousel.dragging) carousel.current = carousel.target;
    const diff = carousel.target - carousel.current;
    const isMoving = Math.abs(diff) >= 0.0005;

    if (!isMoving && !carousel.dragging && !autoDrift) {
      carousel.current = carousel.target;
      layoutCarousel();
      updateCarouselReadout(carousel.current);
      carousel.rafId = null;
      carousel.lastTs = 0;
      return;
    }

    if (isMoving) {
      carousel.current += diff * 0.14;
    } else {
      carousel.current = carousel.target;
    }

    layoutCarousel();
    updateCarouselReadout(carousel.current);
    carousel.rafId = window.requestAnimationFrame(tickCarousel);
  }

  let stripInView = false;
  new IntersectionObserver(([entry]) => {
    stripInView = entry.isIntersecting;
    if (stripInView) startCarouselLoop();
  }).observe(byId("carousel-stage"));

  function startCarouselLoop() {
    if (coinInFlight || state.mode !== "villain" || document.hidden || !stripInView) return;
    if (!carousel.rafId) {
      carousel.lastTs = 0;
      carousel.rafId = window.requestAnimationFrame(tickCarousel);
    }
  }

  function goToSlideIndex(nextTarget) {
    carousel.target = nextTarget;
    updateCarouselReadout(carousel.target, true);
    startCarouselLoop();
  }

  function buildCarousel() {
    const track = byId("carousel-track");
    byId("hero-carousel").style.setProperty("--frame-count", HERO_FRAMES.length);
    carousel.slides = HERO_FRAMES.map((frame, i) => {
      const card = document.createElement("figure");
      card.className = "car-slide";
      card.style.margin = "0";
      card.dataset.frameId = frame.id;

      const turn = document.createElement("div");
      turn.className = "car-photo-turn";
      const front = document.createElement("div");
      front.className = "car-photo-front";
      const back = document.createElement("div");
      back.className = "car-photo-back";
      const monogram = document.createElement("span");
      monogram.className = "car-back-name";
      monogram.textContent = "TÙNG";
      const concept = document.createElement("span");
      concept.className = "car-back-concept";
      back.append(monogram, concept);

      const img = document.createElement("img");
      img.src = frame.src;
      img.alt = `Trần Hoàng Tùng — ${t(frame.label)}`;
      img.draggable = false;

      front.append(img);
      turn.append(front, back);
      card.append(turn);

      card.addEventListener("click", () => {
        if (carousel.moved || reveal) return;
        const diff = wrapOffset(i - carousel.target, HERO_FRAMES.length);
        if (Math.abs(diff) > 0.1) {
          goToSlideIndex(carousel.target + diff);
        }
      });

      return card;
    });

    track.replaceChildren(...carousel.slides);
    measureCarousel();
    layoutCarousel();
    updateCarouselReadout(state.slideIndex);
  }

  function setHeroPhotoSide(card, frame, faceDown) {
    for (const side of [card, card.echo].filter(Boolean)) {
      side.classList.toggle("is-face-down", faceDown);
      side.querySelector(".car-photo-front").setAttribute("aria-hidden", String(faceDown));
      side.querySelector(".car-photo-back").setAttribute("aria-hidden", String(!faceDown));
      side.querySelector("img").alt = faceDown ? "" : `Trần Hoàng Tùng — ${t(frame.label)}`;
    }
  }

  let reveal = null;

  function prepareCards() {
    carousel.slides.forEach((card, i) => {
      setHeroPhotoSide(card, HERO_FRAMES[i], true);
    });
    carousel.dragging = carousel.moved = false;
    byId("carousel-track").classList.remove("is-dragging");
    carousel.target = carousel.current;
    reveal = { animations: [], timers: [], nextIndex: Math.round(carousel.current) };
    measureCarousel();
    layoutCarousel();
  }

  function finishReveal() {
    if (!reveal) return;
    const { animations, timers } = reveal;
    reveal = null;
    timers.forEach(timer => window.clearTimeout(timer));
    animations.forEach(animation => animation.cancel());
    carousel.slides.forEach((card, i) => {
      card.classList.remove("is-turning");
      setHeroPhotoSide(card, HERO_FRAMES[i], false);
    });
    layoutCarousel();
    startCarouselLoop();
  }

  function revealCards() {
    const sequence = reveal;
    if (!sequence) return;
    if (document.hidden) return finishReveal();
    const flipNext = (step) => {
      if (reveal !== sequence) return;
      const i = ((sequence.nextIndex % carousel.slides.length) + carousel.slides.length) % carousel.slides.length;
      const card = carousel.slides[i];
      card.classList.add("is-turning");
      const back = card.querySelector(".car-photo-back");
      const front = card.querySelector(".car-photo-front");
      const angle = deg => `perspective(1050px) rotateY(${deg}deg)`;
      const options = { duration: 850, fill: "both", easing: "cubic-bezier(.42,0,.58,1)" };
      const animations = [
        back.animate([
          { transform: angle(0), opacity: 1 },
          { transform: angle(90), opacity: 1, offset: .5 },
          { transform: angle(90), opacity: 0, offset: .5 },
          { transform: angle(90), opacity: 0 }
        ], options),
        front.animate([
          { transform: angle(-90), opacity: 0 },
          { transform: angle(-90), opacity: 0, offset: .5 },
          { transform: angle(-90), opacity: 1, offset: .5 },
          { transform: angle(0), opacity: 1 }
        ], options)
      ];
      sequence.animations.push(...animations);
      const endTimer = window.setTimeout(() => {
        if (reveal !== sequence) return;
        setHeroPhotoSide(card, HERO_FRAMES[i], false);
        card.classList.remove("is-turning");
        animations.forEach(animation => animation.cancel());
        if (step === carousel.slides.length - 1) return finishReveal();
        sequence.timers.push(window.setTimeout(() => {
          if (reveal !== sequence) return;
          sequence.nextIndex += 1;
          goToSlideIndex(sequence.nextIndex);
          sequence.timers.push(window.setTimeout(() => flipNext(step + 1), 550));
        }, 800));
      }, 850);
      sequence.timers.push(endTimer);
    };
    flipNext(0);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) finishReveal();
    else startCarouselLoop();
  });

  function initCarouselEvents() {
    const track = byId("carousel-track");

    track.addEventListener("pointerdown", (e) => {
      if (reveal) return;
      carousel.dragging = true;
      carousel.moved = false;
      carousel.startX = e.clientX;
      carousel.startTarget = carousel.target;
      track.classList.add("is-dragging");
      startCarouselLoop();
    });

    track.addEventListener("pointermove", (e) => {
      if (!carousel.dragging) return;
      const dx = e.clientX - carousel.startX;
      if (!carousel.moved && Math.abs(dx) > 6) {
        carousel.moved = true;
        track.setPointerCapture(e.pointerId);
      }
      if (carousel.moved) {
        const target = carousel.startTarget - dx / carousel.stepX;
        carousel.target = target;
        updateCarouselReadout(carousel.target);
      }
    });

    const endDrag = () => {
      if (!carousel.dragging) return;
      carousel.dragging = false;
      track.classList.remove("is-dragging");
      if (carousel.moved) {
        goToSlideIndex(Math.round(carousel.target));
      }
      window.setTimeout(() => {
        carousel.moved = false;
      }, 40);
    };

    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);


    byId("hero-carousel").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      if (reveal) return;
      if (e.key === "ArrowLeft") goToSlideIndex(Math.round(carousel.target) - 1);
      if (e.key === "ArrowRight") goToSlideIndex(Math.round(carousel.target) + 1);
    });

    window.addEventListener("resize", () => {
      measureCarousel();
      layoutCarousel();
    });
  }

  function renderHero() {
    const isComedy = state.mode === "comedy";
    const ui = DATA.ui[state.lang];

    document.documentElement.dataset.mode = state.mode;
    byId("npc-lab").hidden = state.mode !== "comedy";
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = state.mode === "comedy" ? "#F7F7F5" : "#0A0A0B";

    byId("hero-kicker").textContent = ui.heroKicker;
    const portrait = byId("hero-portrait");
    portrait.hidden = !isComedy;
    portrait.alt = t(DATA.heroPhotoSources.comedy.label);
    byId("hero-carousel").hidden = isComedy;
    const coinPrompt = document.querySelector(".coin-prompt");
    if (coinPrompt) coinPrompt.hidden = !isComedy;
    carousel.slides.forEach((card, i) => {
      setHeroPhotoSide(card, HERO_FRAMES[i], card.classList.contains("is-face-down"));
      card.querySelector(".car-back-concept").textContent = t(DATA.modes.villain.badge);
    });

    const flipBtn = byId("flip-mode-btn");
    const nextHint = state.mode === "villain" ? ui.flipToComedy : ui.flipToVillain;
    flipBtn.setAttribute("aria-label", nextHint);

    updateCarouselReadout(carousel.current, true);
  }

  function renderFilms() {
    const grid = byId("films-grid");
    const ui = DATA.ui[state.lang];

    const cards = DATA.films.filter(film => film.mode === state.mode).map((film) => {
      const card = document.createElement("article");
      card.className = "film-card";
      if (film.frames.length === 0) card.classList.add("film-card--text-only");

      const visual = document.createElement("div");
      visual.className = "film-visual" + (film.frames.length === 0 ? " is-pending" : "");

      const tag = document.createElement("span");
      tag.className = "film-tag";
      tag.textContent = t(film.typeTag);

      let activeIdx = state.filmFrameIndex[film.id] ?? 0;
      if (activeIdx >= film.frames.length) activeIdx = 0;

      if (film.frames.length > 0) {
        if (film.frames.length > 1) {
          visual.className += " is-carousel";
          const track = document.createElement("div");
          track.className = "film-track";
          const slides = [film.frames[film.frames.length - 1], ...film.frames, film.frames[0]];
          const images = slides.map((frame, index) => {
            const img = document.createElement("img");
            img.src = frame.src;
            img.loading = "lazy";
            img.draggable = false;
            if (index === 0 || index === slides.length - 1) {
              img.alt = "";
              img.setAttribute("aria-hidden", "true");
            }
            track.append(img);
            return img;
          });
          visual.append(track);

          let trackIndex = activeIdx + 1;
          let animating = false;
          let pointerId = null;
          let startX = 0;
          let dragX = 0;

          const updateImages = () => {
            film.frames.forEach((frame, index) => {
              const img = images[index + 1];
              const current = index === activeIdx;
              img.alt = current ? `${t(film.title)} — ${t(frame.label)}` : "";
              img.setAttribute("aria-hidden", String(!current));
            });
          };

          const setPosition = (offset = 0) => {
            track.style.transform = `translate3d(calc(${-trackIndex * 100}% + ${offset}px), 0, 0)`;
          };

          const settle = () => {
            if (trackIndex === 0 || trackIndex === film.frames.length + 1) {
              trackIndex = activeIdx + 1;
            }
            setPosition();
            animating = false;
          };

          const slideTo = (fromIndex, fromOffset = 0) => {
            const width = visual.clientWidth;
            const fromX = -fromIndex * width + fromOffset;
            const toX = -trackIndex * width;
            if (width === 0 || Math.abs(toX - fromX) < 1) {
              settle();
              return;
            }

            animating = true;
            const duration = Math.max(180, Math.round(480 * Math.abs(toX - fromX) / width));
            const motion = track.animate(
              [
                { transform: `translate3d(${fromX}px, 0, 0)` },
                { transform: `translate3d(${toX}px, 0, 0)` }
              ],
              { duration, easing: "cubic-bezier(0.42, 0, 0.58, 1)", fill: "forwards" }
            );
            motion.addEventListener("finish", () => {
              settle();
              motion.cancel();
            }, { once: true });
          };

          const showFrame = (direction) => {
            if (animating || pointerId !== null) return;
            const fromIndex = trackIndex;
            trackIndex += direction;
            activeIdx = (activeIdx + direction + film.frames.length) % film.frames.length;
            state.filmFrameIndex[film.id] = activeIdx;
            updateImages();
            slideTo(fromIndex);
          };

          visual.addEventListener("pointerdown", (event) => {
            if (animating || event.target.closest("button") || (event.pointerType === "mouse" && event.button !== 0)) return;
            pointerId = event.pointerId;
            startX = event.clientX;
            dragX = 0;
            visual.setPointerCapture(pointerId);
          });

          visual.addEventListener("pointermove", (event) => {
            if (event.pointerId !== pointerId) return;
            dragX = Math.max(-visual.clientWidth, Math.min(visual.clientWidth, event.clientX - startX));
            setPosition(dragX);
          });

          const finishDrag = (event, cancelled = false) => {
            if (event.pointerId !== pointerId) return;
            pointerId = null;
            if (visual.hasPointerCapture(event.pointerId)) visual.releasePointerCapture(event.pointerId);
            const distance = Math.abs(dragX);
            const threshold = Math.min(80, visual.clientWidth * 0.18);
            const fromIndex = trackIndex;
            if (!cancelled && distance >= threshold) {
              trackIndex += dragX < 0 ? 1 : -1;
              activeIdx = (activeIdx + (dragX < 0 ? 1 : -1) + film.frames.length) % film.frames.length;
              state.filmFrameIndex[film.id] = activeIdx;
              updateImages();
            }
            slideTo(fromIndex, dragX);
            dragX = 0;
          };

          visual.addEventListener("pointerup", (event) => finishDrag(event));
          visual.addEventListener("pointercancel", (event) => finishDrag(event, true));
          updateImages();
          setPosition();

          for (const [direction, symbol, side] of [[-1, "←", "prev"], [1, "→", "next"]]) {
            const arrow = document.createElement("button");
            arrow.type = "button";
            arrow.className = `film-arrow film-arrow--${side}`;
            arrow.textContent = symbol;
            arrow.setAttribute("aria-label", `${state.lang === "vi" ? (direction < 0 ? "Ảnh trước" : "Ảnh tiếp") : (direction < 0 ? "Previous still" : "Next still")} — ${t(film.title)}`);
            arrow.addEventListener("click", () => showFrame(direction));
            visual.append(arrow);
          }
        } else {
          const img = document.createElement("img");
          img.src = film.frames[0].src;
          img.alt = `${t(film.title)} — ${t(film.frames[0].label)}`;
          img.loading = "lazy";
          visual.append(img);
        }
      } else {
        const lettering = document.createElement("span");
        lettering.className = "film-lettering";
        lettering.setAttribute("aria-hidden", "true");
        lettering.textContent = film.title.vi;
        visual.append(lettering);
      }

      visual.append(tag);

      const body = document.createElement("div");
      body.className = "film-body";

      const header = document.createElement("div");
      header.className = "film-header";
      const title = document.createElement("h3");
      title.className = "film-title";
      title.textContent = t(film.title);
      header.append(title);
      if (t(film.role)) {
        const role = document.createElement("span");
        role.className = "film-role";
        role.textContent = t(film.role);
        header.append(role);
      }

      const billing = document.createElement("p");
      billing.className = "film-billing";
      billing.textContent = t(film.billing);

      const logline = document.createElement("p");
      logline.className = "film-logline";
      logline.textContent = t(film.logline);

      const facts = document.createElement("dl");
      facts.className = "film-facts";
      for (const [label, value] of [[state.lang === "vi" ? "Năm" : "Year", film.year], [ui.director, film.director ? t(film.director) : ui.directorPending], ...(film.production ? [[ui.production, t(film.production)]] : [])]) {
        if (!value || (label === ui.director && !film.director)) continue;
        const item = document.createElement("div");
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = label;
        detail.textContent = value;
        item.append(term, detail);
        facts.append(item);
      }
      body.append(header);
      if (facts.childElementCount) body.append(facts);
      if (t(film.billing)) body.append(billing);
      if (t(film.logline)) body.append(logline);
      if (film.watchUrl) {
        const link = document.createElement("a");
        link.className = "film-link";
        link.href = film.watchUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = ui.watchFilm + " ↗";
        body.append(link);
      }

      if (film.frames.length > 0) {
        card.append(visual, body);
      } else {
        body.prepend(tag);
        card.append(body);
      }
      return card;
    });

    grid.replaceChildren(...cards);
  }

  const tracks = new Map();
  const formatTime = seconds => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");

  function createVoiceTrack(item) {
    const row = document.createElement("div");
    row.className = "voice-track";
    row.dataset.voiceId = item.id;
    row.innerHTML = `
      <button class="voice-play" type="button">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path class="play-mark" d="M6 3l15 9-15 9z"/>
          <path class="pause-mark" d="M5 4h5v16H5zM14 4h5v16h-5z"/>
        </svg>
      </button>
      <div class="voice-info">
        <div class="voice-top"><strong></strong><span class="voice-time"></span></div>
        <div class="voice-sample"></div>
        <div class="voice-wave">
          <svg viewBox="0 0 288 44" preserveAspectRatio="none" aria-hidden="true"></svg>
          <input type="range" min="0" value="0" step="0.1">
        </div>
      </div>`;
    const audio = document.createElement("audio");
    audio.preload = "none";
    audio.src = item.audioUrl;
    row.append(audio);
    const button = row.querySelector("button");
    const seek = row.querySelector("input");
    const time = row.querySelector(".voice-time");
    const line = row.querySelector(".voice-sample");
    line.lang = item.lang;
    line.textContent = "“" + item.sampleLine + "”";
    const svg = row.querySelector(".voice-wave svg");
    const heading = row.querySelector("strong");
    // Peaks are measured from each recording, including its natural pauses.
    const bars = item.peaks.map((height, i) => {
      const bar = document.createElementNS(svg.namespaceURI, "rect");
      bar.setAttribute("x", i * 4);
      bar.setAttribute("y", (44 - height) / 2);
      bar.setAttribute("width", 2.6);
      bar.setAttribute("height", height);
      bar.setAttribute("rx", 1);
      svg.append(bar);
      return bar;
    });
    const error = byId("voice-error");
    function update() {
      const ui = DATA.ui[state.lang];
      const playing = !audio.paused && !audio.ended;
      const duration = Number.isFinite(audio.duration) ? audio.duration : item.duration;
      const current = audio.ended ? 0 : audio.currentTime;
      const name = item.lang === "vi" ? t(item.name) : t(item.name) + " · " + t(item.level);
      row.classList.toggle("is-active", playing);
      if (heading.textContent !== name) heading.textContent = name;
      button.setAttribute("aria-label", (playing ? ui.pause : ui.play) + " · " + name);
      seek.setAttribute("aria-label", ui.seek + " · " + name);
      seek.max = duration;
      seek.value = current;
      time.textContent = formatTime(current) + " / " + formatTime(duration);
      seek.setAttribute("aria-valuetext", time.textContent);
      bars.forEach((bar, i) => bar.classList.toggle("heard", i < current / duration * bars.length));
    }
    function showError() {
      const link = document.createElement("a");
      link.href = item.audioUrl;
      link.textContent = t(item.name);
      error.replaceChildren(DATA.ui[state.lang].voiceError + " ", link);
      error.hidden = false;
      update();
    }
    function play() {
      error.hidden = true;
      tracks.forEach(track => {
        if (track.audio !== audio) track.audio.pause();
      });
      if (audio.error) audio.load();
      audio.play().catch(err => {
        if (err.name !== "AbortError") showError();
      });
    }
    button.addEventListener("click", () => audio.paused ? play() : audio.pause());
    seek.addEventListener("input", () => {
      if (audio.preload === "none") audio.preload = "metadata";
      audio.currentTime = Number(seek.value);
      update();
    });
    ["play", "pause", "ended", "timeupdate", "loadedmetadata", "seeked"].forEach(event =>
      audio.addEventListener(event, update));
    byId("lang-list").append(row);
    return { audio, update };
  }

  function renderSpecs() {
    const portrait = byId("about-photo");
    const portraitSrc = state.mode === "villain"
      ? "assets/photos/headshot-double-villain.webp"
      : "assets/photos/headshot-double.jpg";
    if (portrait.getAttribute("src") !== portraitSrc) portrait.src = portraitSrc;
    portrait.alt = DATA.ui[state.lang].portraitAlt;
    const stats = state.mode === "villain" ? DATA.villainStats : DATA.stats;
    byId("casting-stats").replaceChildren(...stats.map(stat => {
      const group = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = t(stat.label);
      value.textContent = t(stat.value);
      group.append(label, value);
      return group;
    }));
    byId("voice-error").hidden = true;
    DATA.skills.languages.forEach(item => {
      if (!tracks.has(item.id)) tracks.set(item.id, createVoiceTrack(item));
      tracks.get(item.id).update();
    });

    byId("sport-chips").replaceChildren(
      ...(state.mode === "villain" ? [t(DATA.villainSports)] : DATA.skills.sports[state.lang]).map((sport, idx) => {
        const span = document.createElement("span");
        span.className = "sport-pill";
        const icon = document.createElement("span");
        icon.className = "sport-icon";
        icon.textContent = state.mode === "villain" ? "★" : DATA.skills.sportIcons[idx];
        icon.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = sport;
        span.append(icon, label);
        return span;
      })
    );

  }

  function renderNpcLab() {
    const lab = DATA.npcLab;
    byId("npc-eyebrow").textContent = t(lab.eyebrow);
    byId("npc-title").textContent = t(lab.title);

    byId("npc-board").replaceChildren(
      ...lab.items.map((item) => {
        const card = document.createElement("a");
        card.className = "npc-card";
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        const tag = document.createElement("span");
        tag.className = "npc-tag";
        tag.textContent = item.tag;
        const name = document.createElement("p");
        name.className = "npc-name";
        name.textContent = item.name;
        card.append(tag, name);
        return card;
      })
    );
  }

  function mountVideoSlot(slotId, cardId, url, title) {
    const slot = byId(slotId);
    const card = byId(cardId);
    const ui = DATA.ui[state.lang];

    if (!url) {
      if (DATA.media.castingModeHideEmptyVideo) {
        card.hidden = true;
        return;
      }
      card.hidden = false;
      const box = document.createElement("div");
      box.className = "reel-placeholder";
      box.textContent = ui.videoWaiting;
      slot.replaceChildren(box);
      return;
    }

    card.hidden = false;
    if (/youtube\.com|youtu\.be|vimeo\.com/i.test(url)) {
      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.title = title;
      iframe.allowFullscreen = true;
      slot.replaceChildren(iframe);
    } else {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (slotId === "showreel-slot") video.poster = "assets/video/tung-poster-v3.jpg";
      video.src = url;
      video.setAttribute("aria-label", title);
      slot.replaceChildren(video);
    }
  }

  function renderReels() {
    const ui = DATA.ui[state.lang];
    byId("reel-poster-title").textContent = state.lang === "vi" ? "ĐANG VÀO NÉT" : "COMING INTO FOCUS";
    const hasVideo = Boolean(DATA.media.showreelUrl || DATA.media.selfTapeUrl);
    byId("reel-status").hidden = hasVideo;
    byId("reel-poster").hidden = hasVideo;
    mountVideoSlot("showreel-slot", "showreel-card", DATA.media.showreelUrl, ui.showreelName);
    mountVideoSlot("selftape-slot", "selftape-card", DATA.media.selfTapeUrl, ui.introName);
  }

  function renderTranslations() {
    const ui = DATA.ui[state.lang];
    updateMenuLabel();
    document.documentElement.lang = state.lang;
    byId("lang-toggle").setAttribute("aria-label", state.lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt");
    byId("hero-carousel").setAttribute("aria-label", state.lang === "vi" ? "Ảnh diễn viên" : "Actor photos");
    byId("cv-link").href = `cv.html?lang=${state.lang}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (ui[key]) el.textContent = ui[key];
    });
    const punchline = byId("about-villain-punchline");
    punchline.hidden = state.mode !== "villain";
    const laugh = "MOAHEHEHEHHEHEHEHEHE";
    punchline.setAttribute("aria-label", laugh);
    punchline.replaceChildren(...Array.from(laugh, letter => {
      const glyph = document.createElement("span");
      glyph.textContent = letter;
      glyph.setAttribute("aria-hidden", "true");
      return glyph;
    }));
    byId("specs").querySelectorAll('.about-story [data-i18n="aboutStart"], .about-story [data-i18n="aboutRoles"]').forEach((paragraph) => {
      paragraph.hidden = state.mode === "villain";
    });

    document.querySelectorAll("[data-lang-pill]").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.langPill === state.lang);
    });
  }

  function renderAll() {
    renderTranslations();
    renderHero();
    renderFilms();
    renderSpecs();
    renderNpcLab();
    renderReels();
  }

  let coinDeg = 180;
  let coinInFlight = false;

  const coinBeacon = document.querySelector(".coin-beacon");
  // Observe the stationary slot, not the moving coin.
  const coinSlot = coinBeacon.closest(".carousel-bar");
  let coinDrop = null;
  const droppedModes = new Set();
  let dropReady = false;
  let coinInView = false;
  coinBeacon.style.opacity = "0";
  const stopDrop = () => {
    coinDrop?.cancel();
    coinDrop = null;
  };
  const dropCoin = () => {
    if (droppedModes.has(state.mode) || coinInFlight) return;
    droppedModes.add(state.mode);
    coinBeacon.style.opacity = "1";
    if (!coinBeacon.animate) return;
    const rect = coinSlot.getBoundingClientRect();
    const height = rect.bottom + 24;
    const bounce = Math.min(96, rect.height * .32, height * .15);
    const frame = (offset, y, easing = "ease-in") => ({
      offset, transform: "translateY(" + y + "px)", easing
    });
    coinDrop = coinBeacon.animate([
      frame(0, -height, "cubic-bezier(.42,0,.8,.55)"),
      frame(.44, 0, "ease-out"),
      frame(.59, -bounce),
      frame(.74, 0, "ease-out"),
      frame(.825, -bounce * .32),
      frame(.91, 0, "ease-out"),
      frame(.955, -bounce * .08),
      frame(1, 0)
    ], { duration: 1450 });
  };
  coinBeacon.addEventListener("focusin", () => { stopDrop(); droppedModes.add(state.mode); coinBeacon.style.opacity = "1"; });
  const syncCoinGlitter = () => {
    coinBeacon.classList.toggle("is-visible", coinInView && !document.hidden);
  };
  new IntersectionObserver(([entry]) => {
    coinInView = entry.isIntersecting;
    syncCoinGlitter();
    dropReady = coinInView && entry.intersectionRatio >= .4;
    if (dropReady) {
      dropCoin();
    } else if (!coinInView) {
      stopDrop();
    }
  }, { threshold: [0, .4] }).observe(coinSlot);
  document.addEventListener("visibilitychange", syncCoinGlitter);

  byId("flip-mode-btn").addEventListener("click", () => {
    if (coinInFlight) return;
    stopDrop();

    const flipBtn = byId("flip-mode-btn");
    const coinInner = byId("coin-inner");
    const nextMode = state.mode === "villain" ? "comedy" : "villain";
    const rect = flipBtn.getBoundingClientRect();
    const backdrop = document.createElement("div");
    backdrop.className = "coin-flight-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.style.setProperty("--coin-wipe-color", nextMode === "villain" ? "#0A0A0B" : "#F7F7F5");
    const flight = document.createElement("div");
    flight.className = "coin-flip-btn coin-flight";
    flight.setAttribute("aria-hidden", "true");
    // Bound the raster surface so the first frame does not allocate a screen-sized coin.
    const viewportDiagonal = Math.hypot(window.innerWidth, window.innerHeight);
    const diameter = Math.min(640, viewportDiagonal);
    const unit = diameter / 54;
    const startX = rect.left + rect.width / 2 - window.innerWidth / 2;
    const startY = rect.top + rect.height / 2 - window.innerHeight / 2;
    const startScale = rect.width / diameter;
    flight.style.left = `${(window.innerWidth - diameter) / 2}px`;
    flight.style.top = `${(window.innerHeight - diameter) / 2}px`;
    flight.style.width = `${diameter}px`;
    flight.style.height = `${diameter}px`;
    flight.style.perspective = `${720 * unit}px`;
    flight.style.setProperty("--flight-start-x", `${startX}px`);
    flight.style.setProperty("--flight-start-y", `${startY}px`);
    flight.style.setProperty("--flight-start-scale", String(startScale));
    flight.style.setProperty("--flight-cover-scale", String(viewportDiagonal * 1.3 / diameter));
    flight.style.setProperty("--flight-rise-x", `${startX * .48}px`);
    flight.style.setProperty("--flight-rise-y", `${startY * .48 - window.innerHeight * .2}px`);
    flight.style.setProperty("--flight-rise-scale", String(startScale * 3.5));
    flight.style.setProperty("--flight-fall-x", `${startX * .38}px`);
    flight.style.setProperty("--flight-fall-y", `${startY * .38 - window.innerHeight * .12}px`);
    flight.style.setProperty("--flight-fall-scale", String(startScale * 3));
    flight.style.setProperty("--flight-font", `${25 * unit}px`);
    flight.style.setProperty("--flight-border", `${2.5 * unit}px`);
    flight.style.setProperty("--flight-inset", `${3 * unit}px`);
    flight.style.setProperty("--flight-shadow-y", `${8 * unit}px`);
    flight.style.setProperty("--flight-shadow-blur", `${12 * unit}px`);

    const flyingInner = coinInner.cloneNode(true);
    flyingInner.removeAttribute("id");
    flyingInner.style.setProperty("--coin-start", `${coinDeg}deg`);
    flyingInner.style.setProperty("--coin-rise", `${coinDeg + 300}deg`);
    flyingInner.style.setProperty("--coin-apex", `${coinDeg + 540}deg`);
    flyingInner.style.setProperty("--coin-fall", `${coinDeg + 760}deg`);
    flyingInner.style.setProperty("--coin-end", `${coinDeg + 900}deg`);
    flight.appendChild(flyingInner);

    coinInFlight = true;
    finishReveal();
    // Freeze the blurred filmstrip while the foreground coin is moving.
    // Otherwise every carousel frame invalidates the full-screen blur.
    if (carousel.rafId) window.cancelAnimationFrame(carousel.rafId);
    carousel.rafId = null;
    carousel.lastTs = 0;
    document.documentElement.classList.add("coin-is-flying");
    document.body.appendChild(backdrop);
    document.body.appendChild(flight);
    flipBtn.style.visibility = "hidden";
    if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: "smooth" });

    let finished = false;
    let themeChanged = false;
    let themeTimer;
    const changeTheme = () => {
      if (themeChanged) return;
      themeChanged = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      state.mode = nextMode;
      coinBeacon.style.opacity = droppedModes.has(nextMode) ? "1" : "0";
      renderHero();
      renderTranslations();
      renderSpecs();
      renderFilms();
      resetSectionRise();
      if (nextMode === "villain") prepareCards();
      const landing = flipBtn.getBoundingClientRect();
      const endY = Math.min(landing.top + landing.height / 2 - innerHeight / 2, innerHeight * 0.65);
      flight.style.setProperty("--flight-end-x", (landing.left + landing.width / 2 - innerWidth / 2) + "px");
      flight.style.setProperty("--flight-end-y", endY + "px");
    };
    flight.addEventListener("animationstart", (event) => {
      if (event.target === flight) {
        themeTimer = window.setTimeout(changeTheme, 500);
      }
    });
    const onEscape = (event) => {
      if (event.key === "Escape") finish();
    };
    const fallback = window.setTimeout(() => finish(), 1200);
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallback);
      window.clearTimeout(themeTimer);
      document.removeEventListener("keydown", onEscape);
      coinInner.style.transition = "none";
      coinDeg += 900;
      coinInner.style.transform = `rotateY(${coinDeg}deg)`;
      changeTheme();
      window.scrollTo({ top: 0, behavior: "instant" });
      document.documentElement.classList.remove("coin-is-flying");
      backdrop.remove();
      flight.remove();
      flipBtn.style.visibility = "";
      window.requestAnimationFrame(() => { coinInner.style.transition = ""; });
      coinInFlight = false;
      if (dropReady && coinSlot.getBoundingClientRect().top < innerHeight) dropCoin();
      if (nextMode === "villain") revealCards();
    };
    document.addEventListener("keydown", onEscape);
    flight.addEventListener("animationend", (event) => {
      if (event.target === flight) finish();
    });
  });

  const menuToggle = byId("menu-toggle");
  const navLinks = byId("nav-links");
  const mobileNav = window.matchMedia("(max-width: 640px)");
  let menuOpen = false;
  let menuScrollY = 0;

  function updateMenuLabel() {
    byId("menu-toggle").setAttribute("aria-label", state.lang === "vi"
      ? (menuOpen ? "Đóng menu" : "Mở menu")
      : (menuOpen ? "Close menu" : "Open menu"));
  }

  function setMenuOpen(open, restoreFocus = true) {
    open = open && mobileNav.matches;
    if (open === menuOpen) return;
    menuOpen = open;
    if (open) {
      menuScrollY = window.scrollY;
      document.body.style.top = `-${menuScrollY}px`;
    }
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    navLinks.inert = mobileNav.matches && !open;
    byId("main-content").inert = open;
    document.querySelector(".book-footer").inert = open;
    updateMenuLabel();
    if (open) {
      navLinks.querySelector("a").focus({ preventScroll: true });
    } else {
      document.body.style.top = "";
      window.scrollTo({ top: menuScrollY, behavior: "instant" });
      if (restoreFocus) menuToggle.focus({ preventScroll: true });
    }
  }

  menuToggle.addEventListener("click", () => setMenuOpen(!menuOpen));
  document.querySelector(".nav-backdrop").addEventListener("click", () => setMenuOpen(false));
  navLinks.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !menuOpen) return;
    setMenuOpen(false, false);
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (!menuOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setMenuOpen(false);
    }
    if (event.key === "Tab") {
      const controls = [menuToggle, ...navLinks.querySelectorAll("a"), byId("lang-toggle")];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  mobileNav.addEventListener("change", () => {
    setMenuOpen(false, false);
    navLinks.inert = mobileNav.matches;
  });
  navLinks.inert = mobileNav.matches;

  byId("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "vi" ? "en" : "vi";
    renderAll();
  });

  const sectionIds = ["top", "specs", "work", "reels", "book"];
  let navTickPending = false;

  function updateActiveNavDot() {
    navTickPending = false;
    if (menuOpen) return;
    let activeId = "top";
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

    if (nearBottom) {
      activeId = "book";
    } else {
      const triggerY = Math.max(120, window.innerHeight * 0.35);
      for (const id of sectionIds) {
        const el = byId(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          activeId = id;
        }
      }
    }

    document.querySelectorAll('.topnav a[href^="#"]').forEach((link) => {
      link.classList.toggle("is-current", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!navTickPending) {
        navTickPending = true;
        window.requestAnimationFrame(updateActiveNavDot);
      }
    },
    { passive: true }
  );

  byId("hero-portrait").setAttribute("src", DATA.heroPhotoSources.comedy.src);
  buildCarousel();
  initCarouselEvents();
  renderAll();
  let riseObserver;
  function resetSectionRise() {
    riseObserver?.disconnect();
    // Each section rises as one beat when its heading reaches the reveal line.
    const riseGroups = [
      ["#specs .about-story .section-title", "#specs .about-story, #specs .about-photo, #specs .about-details"],
      ["#work .section-title", "#work .section-head, #work .film-card"],
      ["#reels .section-title", "#reels .section-head, #reels .reel-card, #reel-status, #reel-poster"],
      ["#npc-title", "#npc-lab .npc-layout"],
    ].map(([heading, targets]) => ({
      heading: document.querySelector(heading),
      targets: [...document.querySelectorAll(targets)]
    }));
    riseGroups.forEach(group => group.targets.forEach(el => {
      el.classList.toggle("reveal-rise", !!group.heading);
      el.classList.remove("is-visible");
    }));
    riseObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const group = riseGroups.find(item => item.heading === entry.target);
        group?.targets.forEach(el => el.classList.add("is-visible"));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -20% 0px" });
    riseGroups.forEach(group => { if (group.heading) riseObserver.observe(group.heading); });
  }
  resetSectionRise();
  updateActiveNavDot();
  startCarouselLoop();
  window.addEventListener("load", () => {
    measureCarousel();
    layoutCarousel();
    updateActiveNavDot();
    if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
      const savedY = Number(sessionStorage.getItem("tung-refresh-y")) || 0;
      sessionStorage.removeItem("tung-refresh-y");
      if (savedY > 12) {
        window.scrollTo({ top: Math.min(savedY, document.documentElement.scrollHeight), behavior: "instant" });
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }));
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  });
  window.addEventListener("pagehide", () => {
    sessionStorage.setItem("tung-refresh-y", String(window.scrollY));
  });
})();
