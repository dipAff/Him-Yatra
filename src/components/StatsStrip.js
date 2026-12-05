/* ==========================================================================
   StatsStrip Component
   ========================================================================== */

(function () {
  const h = React.createElement;

  window.StatsStrip = function StatsStrip({ stats }) {
    return h(
      'section',
      { className: 'stats-band', 'aria-label': 'Agency Milestones' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'stats-grid' },
          stats.map((item) =>
            h(
              'div',
              { key: item.label, className: 'stat-item' },
              h(
                'div',
                { className: 'stat-value' },
                item.value,
                h('span', { className: 'accent-char' }, item.accent)
              ),
              h('div', { className: 'stat-label' }, item.label)
            )
          )
        )
      )
    );
  };
})();
