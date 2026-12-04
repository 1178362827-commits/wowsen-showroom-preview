(() => {
  if (window.parent === window || new URLSearchParams(location.search).get('embed') !== '1') return;
  const parentOrigin = location.origin;
  try {
    if (window.parent.location.origin !== parentOrigin) return;
  } catch {
    return;
  }

  document.documentElement.classList.add('is-embedded');
  document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.querySelector('main');
    const galleryLink = document.querySelector('#load .loading-gallery');
    if (galleryLink) galleryLink.target = '_parent';

    let lastHeight = 0;
    const reportHeight = () => {
      const height = Math.ceil(viewer.getBoundingClientRect().height);
      if (height <= 0 || height === lastHeight) return;
      lastHeight = height;
      window.parent.postMessage({ type: 'wowsen:mellow-frame-height', height }, parentOrigin);
    };

    // Measure the content itself so enlarging the iframe cannot enlarge the report.
    new ResizeObserver(reportHeight).observe(viewer);
    reportHeight();
  }, { once: true });
})();
