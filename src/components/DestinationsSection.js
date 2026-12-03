/* ==========================================================================
   DestinationsSection Component
   ========================================================================== */

(function () {
  const { useState, createElement: h } = React;

  window.DestinationsSection = function DestinationsSection({ destinations, onSelectDestination }) {
    const [stateFilter, setStateFilter] = useState('All');
    const Icons = window.HimYatraIcons;

    const states = ['All', 'Himachal Pradesh', 'Uttarakhand'];
    const filtered =
      stateFilter === 'All'
        ? destinations
        : destinations.filter((d) => d.state === stateFilter);

    return h(
      'section',
      { id: 'destinations', className: 'destinations-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-split-header' },
          h(
            'h2',
            { className: 'section-title-xl' },
            'Destinations ',
            h('br'),
            'Travelers Love'
          ),
          h(
            'p',
            { className: 'section-desc-caps' },
            'Explore high-altitude cold deserts, sacred Garhwal temple valleys, pine-scented colonial ridges, and emerald Himalayan trails.'
          )
        ),
        h(
          'div',
          { className: 'filter-toolbar' },
          h(
            'div',
            { className: 'pill-group', role: 'tablist', 'aria-label': 'Filter destinations by state' },
            states.map((st) =>
              h(
                'button',
                {
                  key: st,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': stateFilter === st,
                  className: `filter-pill${stateFilter === st ? ' active' : ''}`,
                  onClick: () => setStateFilter(st),
                },
                st === 'All' ? 'All Mountain Regions' : st
              )
            )
          ),
          h(
            'span',
            { style: { fontSize: '0.84rem', fontWeight: 600, color: 'var(--color-ink-muted)' } },
            `Showing ${filtered.length} destinations`
          )
        ),
        h(
          'div',
          { className: 'destinations-grid' },
          filtered.map((dest) =>
            h(
              'article',
              { key: dest.id, className: 'destination-card' },
              h(
                'div',
                { className: 'destination-img-wrap' },
                h('img', { src: dest.image, alt: `${dest.name}, ${dest.state}`, loading: 'lazy' }),
                h('span', { className: 'destination-state-badge' }, dest.state),
                h('span', { className: 'destination-alt-badge' }, dest.altitude)
              ),
              h(
                'div',
                { className: 'destination-body' },
                h('h3', { className: 'destination-title' }, dest.name),
                h(
                  'div',
                  { className: 'destination-season' },
                  h(Icons.Calendar, { size: 13 }),
                  h('span', null, `Best Season: ${dest.bestSeason}`)
                ),
                h('p', { className: 'destination-desc' }, dest.description),
                h(
                  'div',
                  { className: 'destination-footer' },
                  h(
                    'span',
                    { className: 'destination-count' },
                    `${dest.packagesCount} ${dest.packagesCount === 1 ? 'Package' : 'Packages'}`
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'destination-explore-btn',
                      onClick: () => onSelectDestination(dest.id),
                    },
                    h('span', null, 'Explore'),
                    h(Icons.ArrowUpRight, { size: 13 })
                  )
                )
              )
            )
          )
        )
      )
    );
  };
})();
