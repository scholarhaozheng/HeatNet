(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const chapterLinks = [...document.querySelectorAll('.page-index nav a')];
  const sections = chapterLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const markChapter = (id) => {
    chapterLinks.forEach((link) => {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  let chapterFramePending = false;
  const updateChapter = () => {
    let current = '';
    const readingLine = Math.max(110, window.innerHeight * 0.25);
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= readingLine) current = section.id;
    });
    if (window.matchMedia('(max-width: 900px)').matches &&
        ['dates', 'thermal', 'roads', 'networks', 'service'].includes(current)) current = 'workflow';
    markChapter(current);
    chapterFramePending = false;
  };
  const scheduleChapterUpdate = () => {
    if (!chapterFramePending) {
      chapterFramePending = true;
      requestAnimationFrame(updateChapter);
    }
  };
  window.addEventListener('scroll', scheduleChapterUpdate, { passive: true });
  window.addEventListener('resize', scheduleChapterUpdate);
  updateChapter();

  const thresholdButtons = [...document.querySelectorAll('[data-threshold]')];
  const exampleRoads = [...document.querySelectorAll('[data-road]')];
  thresholdButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const threshold = Number(button.dataset.threshold);
      const constrained = [];
      thresholdButtons.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
      exampleRoads.forEach((road) => {
        const isConstrained = Number(road.dataset.value) > threshold;
        road.dataset.constrained = String(isConstrained);
        road.querySelector('strong').textContent = isConstrained ? 'Constrained' : 'Available';
        if (isConstrained) constrained.push(road.dataset.road);
      });
      const names = constrained.length > 1 ? constrained.slice(0, -1).join(', ') + ' and ' + constrained.at(-1) : constrained[0];
      document.getElementById('threshold-summary').textContent = constrained.length
        ? `At UTCI >${threshold}°C, ${constrained.length === 1 ? 'road' : 'roads'} ${names} ${constrained.length === 1 ? 'is' : 'are'} constrained.`
        : `At UTCI >${threshold}°C, all three illustrative roads remain available.`;
    });
  });

  const dialog = document.getElementById('framework-dialog');
  const frameworkScroll = dialog.querySelector('.framework-dialog-scroll');
  const zoomButtons = [...dialog.querySelectorAll('[data-zoom-button]')];
  const setFrameworkZoom = (zoom) => {
    frameworkScroll.dataset.zoom = zoom;
    zoomButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.zoomButton === zoom)));
  };
  const closeFramework = () => {
    dialog.close();
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-open-framework]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const sourceImage = document.querySelector('.framework-image img');
      const selectedSource = sourceImage.currentSrc || sourceImage.src;
      const dialogImage = frameworkScroll.querySelector('img');
      dialogImage.src = selectedSource;
      frameworkScroll.dataset.layout = selectedSource.includes('-mobile.svg') ? 'portrait' : 'landscape';
      dialog.querySelector('.figure-file-link').href = selectedSource;
      setFrameworkZoom('fit');
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      frameworkScroll.scrollTo(0, 0);
    });
  });
  document.getElementById('close-framework').addEventListener('click', closeFramework);
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeFramework();
  });
  zoomButtons.forEach((button) => button.addEventListener('click', () => setFrameworkZoom(button.dataset.zoomButton)));
  frameworkScroll.querySelector('img').addEventListener('click', () => setFrameworkZoom(frameworkScroll.dataset.zoom === 'fit' ? 'detail' : 'fit'));
})();
