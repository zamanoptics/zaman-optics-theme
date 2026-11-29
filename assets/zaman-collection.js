(() => {
  function initCollection() {
    const form = document.getElementById('ZCF');
    if (!form || form.dataset.initialized) return;
    form.dataset.initialized = 'true';
    const sidebar = document.getElementById('zamanSidebar');
    const overlay = document.getElementById('zamanFilterOverlay');
    const trigger = document.querySelector('.zcoll-filter-toggle');
    const mobile = window.matchMedia('(max-width: 989px)');
    function syncSidebar() {
      sidebar.inert = mobile.matches && !sidebar.classList.contains('zcoll-sidebar--open');
      if (!mobile.matches) window.zamanCloseFilter(false);
    }
    window.zamanOpenFilter = () => {
      sidebar.inert = false;
      sidebar.classList.add('zcoll-sidebar--open');
      overlay.classList.add('zcoll-overlay--open');
      trigger.setAttribute('aria-expanded', 'true');
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      document.documentElement.classList.add('zo-dialog-open');
      sidebar.querySelector('.zcoll-sidebar-close').focus();
    };
    window.zamanCloseFilter = (restoreFocus = true) => {
      sidebar.classList.remove('zcoll-sidebar--open');
      overlay.classList.remove('zcoll-overlay--open');
      trigger.setAttribute('aria-expanded', 'false');
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      document.documentElement.classList.remove('zo-dialog-open');
      sidebar.inert = mobile.matches;
      if (restoreFocus && mobile.matches) trigger.focus();
    };
    window.zamanApplySort = (value) => {
      const url = new URL(window.location.href);
      url.searchParams.set('sort_by', value);
      url.searchParams.delete('page');
      window.location.assign(url);
    };
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const min = form.querySelector('[name="filter.v.price.gte"]');
      const max = form.querySelector('[name="filter.v.price.lte"]');
      if (min && max && min.value !== '' && max.value !== '' && Number(min.value) > Number(max.value)) {
        max.setCustomValidity('Maximum price must be equal to or greater than the minimum.');
      }
      if (!form.reportValidity()) return;
      const tags = Array.from(form.querySelectorAll('.zcf-tag-filter:checked')).map((input) => input.dataset.tagHandle);
      const url = new URL(form.dataset.collectionUrl + (tags.length ? '/' + tags.map(encodeURIComponent).join('+') : ''), location.origin);
      const params = new URLSearchParams();
      for (const [key, value] of new FormData(form)) {
        if (String(value).trim()) params.append(key, value);
      }
      url.search = params.toString();
      window.location.assign(url);
    });
    form.addEventListener('input', () => form.querySelectorAll('input[type="number"]').forEach((input) => input.setCustomValidity('')));
    form.addEventListener('change', (event) => {
      if (event.target.matches('.zcf-tag-filter') && event.target.checked) {
        // Shopify tag URLs use AND logic. One fallback value per group avoids impossible combinations.
        event.target.closest('.zcf-group').querySelectorAll('.zcf-tag-filter').forEach((input) => {
          if (input !== event.target) input.checked = false;
        });
      }
      // On desktop a ticked box applies straight away; the mobile drawer waits for "Show results".
      if (event.target.matches('.zcf-cb') && !mobile.matches) form.requestSubmit();
    });
    sidebar.addEventListener('keydown', (event) => {
      if (!mobile.matches || !sidebar.classList.contains('zcoll-sidebar--open')) return;
      if (event.key === 'Escape') { event.preventDefault(); window.zamanCloseFilter(); }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(sidebar.querySelectorAll('a,button,input,summary,select')).filter((el) => !el.disabled && el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    mobile.addEventListener('change', syncSidebar);
    syncSidebar();
  }
  function initLoadMore() {
    const more = document.querySelector('[data-zcoll-more]');
    const grid = document.querySelector('[data-zcoll-grid]');
    if (!more || !grid || more.dataset.initialized) return;
    more.dataset.initialized = 'true';
    const status = more.querySelector('[data-zcoll-status]');
    const bar = more.querySelector('.zcoll-more__bar span');
    const button = more.querySelector('[data-zcoll-more-btn]');
    const shown = document.querySelector('[data-zcoll-shown]');
    const pagination = document.querySelector('[data-zcoll-pagination]');
    const total = Number(more.dataset.total) || 0;
    let nextUrl = more.dataset.nextUrl;
    let loading = false;
    let observer;
    document.documentElement.classList.add('zcoll-js-more');
    // Page numbers stay as the no-JavaScript fallback, and for anyone who lands on page 2 or later.
    if (pagination && pagination.dataset.currentPage === '1') pagination.hidden = true;

    function update() {
      const count = grid.children.length;
      if (shown) shown.textContent = count;
      if (bar && total) bar.style.width = Math.min(100, (count / total) * 100) + '%';
    }

    async function loadNext() {
      if (loading || !nextUrl) return;
      loading = true;
      more.classList.add('is-loading');
      status.textContent = 'Loading more styles…';
      try {
        const response = await fetch(nextUrl, { credentials: 'same-origin' });
        if (!response.ok) throw new Error(response.status);
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const items = doc.querySelectorAll('[data-zcoll-grid] > *');
        items.forEach((item) => grid.appendChild(document.importNode(item, true)));
        const nextMore = doc.querySelector('[data-zcoll-more]');
        nextUrl = nextMore ? nextMore.dataset.nextUrl : null;
        update();
        status.textContent = 'Showing ' + grid.children.length + ' of ' + total + ' styles.';
        if (!nextUrl) finish();
        else {
          button.href = nextUrl;
          // Re-observing fires a fresh check, so a tall screen keeps filling without another scroll.
          if (observer) { observer.unobserve(more); observer.observe(more); }
        }
      } catch (error) {
        status.textContent = 'Couldn’t load more styles. Try again.';
        if (observer) observer.disconnect();
        more.classList.add('is-error');
      } finally {
        loading = false;
        more.classList.remove('is-loading');
      }
    }

    function finish() {
      if (observer) observer.disconnect();
      more.classList.add('is-done');
      button.hidden = true;
    }

    button.addEventListener('click', (event) => {
      event.preventDefault();
      more.classList.remove('is-error');
      loadNext();
    });

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadNext();
      }, { rootMargin: '0px 0px 800px 0px' });
      observer.observe(more);
    } else {
      more.classList.add('is-manual');
    }
  }

  initCollection();
  initLoadMore();
  document.addEventListener('shopify:section:load', () => { initCollection(); initLoadMore(); });
})();
