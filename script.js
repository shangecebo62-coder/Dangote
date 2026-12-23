(() => {
  const params = new URLSearchParams(window.location.search);
  const pageSlug = params.get('page');
  const pages = window.SITE_PAGES || {};
  const currentPage = pageSlug && pages[pageSlug] ? pages[pageSlug] : null;

  const renderInnerPage = () => {
    if (!currentPage) return;

    const main = document.querySelector('main');
    document.body.classList.add('inner-page');
    document.body.classList.add(`page-${pageSlug}`);
    main.innerHTML = currentPage.fullPage ? currentPage.html : `
        <section class="inner-hero" style="--page-image:url('assets/${currentPage.hero}')">
          <div class="inner-hero-shade"></div>
          <div class="page-container inner-hero-copy">
            <p>${currentPage.kicker}</p>
            <h1>${currentPage.title}</h1>
            <span>${currentPage.intro}</span>
          </div>
        </section>
        ${currentPage.html}
      `;
    document.title = `${currentPage.title} | Dangote Petroleum Refinery`;
  };

  renderInnerPage();

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  const mobileNavigation = window.matchMedia('(max-width: 1024px)');

  const setMenu = open => {
    if (!menu || !menuButton) return;
    menu.classList.toggle('open', open);
    menuButton.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  menuButton?.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

  document.querySelectorAll('.has-dropdown > a').forEach(parentLink => {
    parentLink.addEventListener('click', event => {
      if (!mobileNavigation.matches) return;
      event.preventDefault();
      const parent = parentLink.closest('.has-dropdown');
      const expanded = parent.classList.toggle('submenu-open');
      parentLink.setAttribute('aria-expanded', String(expanded));
    });
  });

  const resetResponsiveNavigation = event => {
    if (!event.matches) {
      setMenu(false);
      document.querySelectorAll('.has-dropdown').forEach(item => item.classList.remove('submenu-open'));
      document.querySelectorAll('.has-dropdown > a').forEach(link => link.setAttribute('aria-expanded', 'false'));
    }
  };

  mobileNavigation.addEventListener?.('change', resetResponsiveNavigation);

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      setMenu(false);
      document.querySelectorAll('.has-dropdown').forEach(item => item.classList.remove('submenu-open'));
      document.querySelectorAll('.has-dropdown > a').forEach(link => link.setAttribute('aria-expanded', 'false'));
      menuButton?.focus();
    }
  });

  const markCurrentNavigation = () => {
    document.querySelectorAll('.nav-menu a').forEach(link => link.classList.remove('active'));
    const homeLink = document.querySelector('.nav-item:first-of-type > a');

    if (!currentPage) {
      homeLink?.classList.add('active');
      return;
    }

    document.querySelector(`.nav-menu a[href="?page=${pageSlug}"]`)?.classList.add('active');

    if (['about-us', 'board-of-directors', ...(window.SITE_DIRECTORS || []).map(item => item.slug)].includes(pageSlug)) {
      homeLink?.classList.add('active');
    }
    if (['petrochemicals', 'technical-data-sheet', 'material-safety-data-sheet', 'certificate-of-analysis'].includes(pageSlug)) {
      document.querySelector('.nav-item:nth-of-type(2) > a')?.classList.add('active');
    }
  };

  markCurrentNavigation();

  const initialiseReveals = () => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  };

  initialiseReveals();

  const heroSlides = [...document.querySelectorAll('.hero-slide')];
  let activeHeroSlide = 0;
  if (heroSlides.length > 1) {
    window.setInterval(() => {
      heroSlides[activeHeroSlide].classList.remove('is-active');
      activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
      heroSlides[activeHeroSlide].classList.add('is-active');
    }, 10000);
  }

  const filmMedia = document.querySelector('.home-film-media');
  const filmFrame = filmMedia?.querySelector('iframe');
  if (filmFrame) {
    let listeningAttempts = 0;
    const postToFilm = payload => filmFrame.contentWindow?.postMessage(JSON.stringify(payload), '*');
    const startListening = () => {
      postToFilm({ event: 'listening', id: 'dangote-project-film' });
      listeningAttempts += 1;
      if (listeningAttempts >= 8) window.clearInterval(listeningTimer);
    };
    const listeningTimer = window.setInterval(startListening, 1000);
    filmFrame.addEventListener('load', startListening);
    window.addEventListener('message', event => {
      if (event.source !== filmFrame.contentWindow) return;
      let data = event.data;
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch { return; }
      }
      if (data?.event === 'onReady') postToFilm({ event: 'command', func: 'playVideo', args: [] });
      if (data?.event === 'infoDelivery' && data.info?.playerState === 1) {
        filmMedia.classList.add('is-playing');
        window.clearInterval(listeningTimer);
      }
    });
  }

  const petrochemicalsFrame = document.querySelector('#petrochemicals-background-video');
  if (petrochemicalsFrame) {
    let captionDisableAttempts = 0;
    const postToPetrochemicalsVideo = payload => petrochemicalsFrame.contentWindow?.postMessage(JSON.stringify(payload), '*');
    const disablePetrochemicalsCaptions = () => {
      if (captionDisableAttempts >= 12) return;
      postToPetrochemicalsVideo({ event: 'listening', id: 'petrochemicals-background-video' });
      postToPetrochemicalsVideo({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] });
      postToPetrochemicalsVideo({ event: 'command', func: 'setOption', args: ['cc', 'track', {}] });
      captionDisableAttempts += 1;
      if (captionDisableAttempts >= 12) window.clearInterval(captionDisableTimer);
    };
    const captionDisableTimer = window.setInterval(disablePetrochemicalsCaptions, 750);
    petrochemicalsFrame.addEventListener('load', disablePetrochemicalsCaptions);
    window.addEventListener('message', event => {
      if (event.source !== petrochemicalsFrame.contentWindow) return;
      let data = event.data;
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch { return; }
      }
      if (data?.event === 'onReady' || data?.event === 'onApiChange') {
        disablePetrochemicalsCaptions();
      }
    });
    disablePetrochemicalsCaptions();
  }

  const sustainabilityPillars = [...document.querySelectorAll('[data-sustainability-pillar]')];
  const sustainabilityReadMore = document.querySelector('[data-sustainability-read-more]');
  const setSustainabilityPillar = (pillar, open) => {
    pillar.classList.toggle('is-flipped', open);
    pillar.setAttribute('aria-pressed', String(open));
  };

  sustainabilityPillars.forEach(pillar => {
    pillar.addEventListener('click', () => {
      setSustainabilityPillar(pillar, !pillar.classList.contains('is-flipped'));
      sustainabilityReadMore?.setAttribute('aria-expanded', String(sustainabilityPillars.every(item => item.classList.contains('is-flipped'))));
    });
    pillar.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      setSustainabilityPillar(pillar, false);
      sustainabilityReadMore?.setAttribute('aria-expanded', 'false');
    });
  });

  sustainabilityReadMore?.addEventListener('click', event => {
    event.preventDefault();
    const showDetails = !sustainabilityPillars.every(pillar => pillar.classList.contains('is-flipped'));
    sustainabilityPillars.forEach(pillar => setSustainabilityPillar(pillar, showDetails));
    sustainabilityReadMore.setAttribute('aria-expanded', String(showDetails));
    document.querySelector('#sustainability-pillars')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  const newsSearch = document.querySelector('[data-news-search]');
  const newsForm = document.querySelector('[data-news-form]');
  const newsCards = [...document.querySelectorAll('[data-news-card]')];
  const newsPagination = document.querySelector('[data-news-pagination]');
  const newsEmpty = document.querySelector('[data-news-empty]');
  const newsStatus = document.querySelector('[data-news-status]');
  const newsClear = document.querySelector('[data-news-clear]');
  let currentNewsPage = 1;
  const newsPageCount = Math.ceil(newsCards.length / 6);

  const newsPaginationItems = () => {
    if (newsPageCount <= 5) return Array.from({ length: newsPageCount }, (_, index) => index + 1);
    if (currentNewsPage <= 2) return [1, 2, 3, 'dots', newsPageCount];
    if (currentNewsPage >= newsPageCount - 1) return [1, 'dots', newsPageCount - 2, newsPageCount - 1, newsPageCount];
    return [1, 2, 3, 4, newsPageCount];
  };

  const drawNewsPagination = () => {
    if (!newsPagination) return;
    newsPagination.innerHTML = newsPaginationItems().map(item => item === 'dots'
      ? '<span aria-hidden="true">…</span>'
      : `<button type="button" class="${item === currentNewsPage ? 'is-current' : ''}" data-news-page-button="${item}"${item === currentNewsPage ? ' aria-current="page"' : ''} aria-label="Show news page ${item}">${item}</button>`
    ).join('');
  };

  const renderNews = () => {
    if (!newsSearch || !newsCards.length) return;
    const query = newsSearch.value.trim().toLocaleLowerCase();
    let matchCount = 0;

    newsCards.forEach(card => {
      const matchesSearch = !query || card.dataset.newsSearchText.includes(query);
      if (matchesSearch) matchCount += 1;
      card.hidden = query ? !matchesSearch : Number(card.dataset.newsPage) !== currentNewsPage;
    });

    if (newsPagination) newsPagination.hidden = Boolean(query);
    if (newsEmpty) newsEmpty.hidden = matchCount !== 0;
    if (newsClear) newsClear.hidden = !query;
    if (newsStatus) {
      newsStatus.textContent = query
        ? `${matchCount} news ${matchCount === 1 ? 'item matches' : 'items match'} your search.`
        : `Showing page ${currentNewsPage} of ${newsPageCount}.`;
    }
    if (!query) drawNewsPagination();
  };

  newsSearch?.addEventListener('input', () => {
    currentNewsPage = 1;
    renderNews();
  });

  newsForm?.addEventListener('submit', event => {
    event.preventDefault();
    renderNews();
  });

  newsForm?.addEventListener('reset', () => {
    currentNewsPage = 1;
    window.requestAnimationFrame(renderNews);
  });

  newsPagination?.addEventListener('click', event => {
    const button = event.target.closest('[data-news-page-button]');
    if (!button) return;
    currentNewsPage = Number(button.dataset.newsPageButton);
    renderNews();
    document.querySelector('.newsroom-live-search-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  renderNews();

  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const topic = String(data.get('topic') || '').trim();
      const subject = String(form.dataset.subject || topic || 'Website enquiry').trim();
      const message = String(data.get('message') || '').trim();
      const status = form.querySelector('.form-status');
      if (status) status.textContent = 'Thanks — your message has been recorded.';
      form.reset();
    });
  });
})();
