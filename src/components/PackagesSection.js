/* ==========================================================================
   PackagesSection Component
   Category filtering + Destination cross-filtering + Itinerary/Book CTAs
   ========================================================================== */

(function () {
  const h = React.createElement;

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  window.PackagesSection = function PackagesSection({
    packages,
    categories,
    activeCategory,
    onCategoryChange,
    activeDestinationId,
    destinations,
    onClearDestination,
    onViewItinerary,
    onBookPackage,
  }) {
    const Icons = window.HimYatraIcons;

    const filteredPackages = packages.filter((pkg) => {
      const matchesCat = activeCategory === 'All' || pkg.category === activeCategory;
      const matchesDest =
        !activeDestinationId ||
        activeDestinationId === 'all' ||
        pkg.destinationId === activeDestinationId;
      return matchesCat && matchesDest;
    });

    const activeDestObj = destinations.find((d) => d.id === activeDestinationId);

    return h(
      'section',
      { id: 'packages', className: 'packages-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-split-header' },
          h(
            'h2',
            { className: 'section-title-xl' },
            'Curated Tour ',
            h('br'),
            'Packages'
          ),
          h(
            'p',
            { className: 'section-desc-caps' },
            'Transparent per-person packages starting from Delhi, Chandigarh, and Haridwar with handpicked boutique stays and local mountain captains.'
          )
        ),
        h(
          'div',
          { className: 'filter-toolbar' },
          h(
            'div',
            { className: 'pill-group', role: 'tablist', 'aria-label': 'Filter packages by category' },
            categories.map((cat) =>
              h(
                'button',
                {
                  key: cat,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': activeCategory === cat,
                  className: `filter-pill${activeCategory === cat ? ' active' : ''}`,
                  onClick: () => onCategoryChange(cat),
                },
                cat
              )
            )
          ),
          h(
            'span',
            { style: { fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-ink-muted)' } },
            `${filteredPackages.length} ${filteredPackages.length === 1 ? 'package' : 'packages'} found`
          )
        ),
        activeDestObj &&
          h(
            'div',
            { className: 'active-filter-banner' },
            h(
              'span',
              null,
              'Filtering packages featuring: ',
              h('strong', null, `${activeDestObj.name} (${activeDestObj.state})`)
            ),
            h(
              'button',
              { type: 'button', className: 'clear-filter-btn', onClick: onClearDestination },
              'Show All Destinations'
            )
          ),
        filteredPackages.length === 0
          ? h(
              'div',
              {
                style: {
                  textAlign: 'center',
                  padding: '3rem 1.5rem',
                  background: 'var(--color-cream)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border-light)',
                },
              },
              h('h3', { style: { marginBottom: '0.5rem' } }, 'No packages match this exact combination'),
              h(
                'p',
                { style: { color: 'var(--color-ink-muted)', marginBottom: '1.25rem' } },
                'Clear your destination filter or let our Shimla planners design a custom route for your dates.'
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn-primary',
                  onClick: () => {
                    onClearDestination();
                    onCategoryChange('All');
                  },
                },
                'Reset All Filters'
              )
            )
          : h(
              'div',
              { className: 'packages-grid' },
              filteredPackages.map((pkg) =>
                h(
                  'article',
                  { key: pkg.id, className: 'package-card' },
                  h(
                    'div',
                    { className: 'package-img-wrap' },
                    h('img', { src: pkg.image, alt: pkg.title, loading: 'lazy' }),
                    h('span', { className: 'package-category-tag' }, pkg.category),
                    h(
                      'span',
                      { className: 'package-rating-pill' },
                      h(Icons.Star, { size: 12 }),
                      h('span', null, `${pkg.rating} (${pkg.reviews})`)
                    ),
                    h(
                      'div',
                      { className: 'package-duration-bar' },
                      h('span', null, pkg.duration),
                      h('span', null, `Ex: ${pkg.startCity}`)
                    )
                  ),
                  h(
                    'div',
                    { className: 'package-body' },
                    h('div', { className: 'package-route' }, pkg.route),
                    h('h3', { className: 'package-title' }, pkg.title),
                    h('p', { className: 'package-summary' }, pkg.summary),
                    h(
                      'div',
                      { className: 'package-highlights' },
                      pkg.highlights.slice(0, 3).map((tag) =>
                        h('span', { key: tag, className: 'highlight-chip' }, tag)
                      )
                    ),
                    h(
                      'div',
                      { className: 'package-footer' },
                      h(
                        'div',
                        null,
                        h('span', { className: 'package-price-label' }, 'Starting from'),
                        h(
                          'div',
                          { className: 'package-price-value' },
                          formatINR(pkg.price),
                          h('span', { className: 'package-price-unit' }, ' /person')
                        )
                      ),
                      h(
                        'div',
                        { className: 'package-card-actions' },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'btn btn-outline-dark btn-sm',
                            onClick: () => onViewItinerary(pkg),
                          },
                          'Itinerary'
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'btn btn-primary btn-sm',
                            onClick: () => onBookPackage(pkg),
                          },
                          'Reserve'
                        )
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
