/* ==========================================================================
   PackageDetailModal Component
   Day-by-Day Itinerary + Inclusions & Exclusions + Direct Reserve CTA
   ========================================================================== */

(function () {
  const { useEffect, createElement: h } = React;

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  window.PackageDetailModal = function PackageDetailModal({ pkg, onClose, onReserve }) {
    const Icons = window.HimYatraIcons;

    useEffect(() => {
      if (!pkg) return undefined;
      function handleKeyDown(e) {
        if (e.key === 'Escape') onClose();
      }
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }, [pkg, onClose]);

    if (!pkg) return null;

    return h(
      'div',
      {
        className: 'modal-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'itinerary-modal-title',
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        },
      },
      h(
        'div',
        { className: 'modal-dialog' },
        h(
          'div',
          { className: 'modal-hero-bar' },
          h('img', { src: pkg.image, alt: pkg.title, loading: 'lazy' }),
          h(
            'button',
            {
              type: 'button',
              className: 'modal-close-btn',
              'aria-label': 'Close itinerary dialog',
              onClick: onClose,
            },
            h(Icons.X, { size: 18 })
          ),
          h(
            'div',
            { className: 'modal-hero-overlay' },
            h(
              'span',
              {
                className: 'eyebrow',
                style: { color: '#9ed8bf', marginBottom: '0.35rem' },
              },
              `${pkg.category} • ${pkg.state}`
            ),
            h(
              'h2',
              {
                id: 'itinerary-modal-title',
                style: { fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', fontWeight: 800 },
              },
              pkg.title
            ),
            h(
              'p',
              { style: { fontSize: '0.85rem', opacity: 0.9 } },
              pkg.route
            )
          )
        ),
        h(
          'div',
          { className: 'modal-scroll-body' },
          h(
            'div',
            { className: 'modal-meta-strip' },
            h('div', { className: 'meta-cell' }, h('span', null, 'Duration'), h('strong', null, pkg.duration)),
            h('div', { className: 'meta-cell' }, h('span', null, 'Pickup Point'), h('strong', null, pkg.startCity)),
            h('div', { className: 'meta-cell' }, h('span', null, 'Best Season'), h('strong', null, pkg.bestSeason)),
            h('div', { className: 'meta-cell' }, h('span', null, 'Trip Pace'), h('strong', null, pkg.difficulty))
          ),
          h(
            'h3',
            {
              style: {
                fontSize: '1.05rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.9rem',
              },
            },
            'Day-by-Day Itinerary'
          ),
          h(
            'div',
            { className: 'itinerary-timeline' },
            pkg.itinerary.map((item) =>
              h(
                'div',
                { key: item.day, className: 'day-card' },
                h(
                  'div',
                  { className: 'day-card-head' },
                  h('span', { className: 'day-badge' }, `Day 0${item.day}`),
                  h(
                    'span',
                    { className: 'day-Stay-tag' },
                    `${item.stay} • Meals: ${item.meals}`
                  )
                ),
                h('h4', { className: 'day-title' }, item.title),
                h('p', { className: 'day-desc' }, item.description)
              )
            )
          ),
          h(
            'div',
            { className: 'inc-exc-grid' },
            h(
              'div',
              { className: 'inc-box' },
              h('h4', null, 'Package Inclusions'),
              h(
                'ul',
                { className: 'check-list' },
                pkg.inclusions.map((inc, idx) =>
                  h(
                    'li',
                    { key: idx },
                    h(Icons.Check, { size: 15 }),
                    h('span', null, inc)
                  )
                )
              )
            ),
            h(
              'div',
              { className: 'exc-box' },
              h('h4', null, 'Package Exclusions'),
              h(
                'ul',
                { className: 'check-list' },
                pkg.exclusions.map((exc, idx) =>
                  h(
                    'li',
                    { key: idx },
                    h(Icons.X, { size: 15 }),
                    h('span', null, exc)
                  )
                )
              )
            )
          )
        ),
        h(
          'div',
          { className: 'modal-footer-bar' },
          h(
            'div',
            null,
            h(
              'span',
              { style: { fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--color-ink-subtle)', display: 'block' } },
              'All-Inclusive Package Rate'
            ),
            h(
              'strong',
              { style: { fontSize: '1.35rem', fontWeight: 800 } },
              `${formatINR(pkg.price)} `,
              h('span', { style: { fontSize: '0.82rem', fontWeight: 500, color: 'var(--color-ink-muted)' } }, 'per person')
            )
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'btn btn-primary',
              onClick: () => {
                onClose();
                onReserve(pkg);
              },
            },
            h('span', null, 'Reserve / Customize This Trip'),
            h(Icons.ArrowUpRight, { size: 15 })
          )
        )
      )
    );
  };
})();
