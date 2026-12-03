/* ==========================================================================
   HeroSection Component
   Twilight #0B1A1F Mountain Backdrop + Trust Badge + Finder Card + 3-Card Deck
   ========================================================================== */

(function () {
  const { useState, createElement: h } = React;

  window.HeroSection = function HeroSection({
    destinations,
    categories,
    onQuickFilter,
    onOpenBooking,
    onSelectDestination,
  }) {
    const [destination, setDestination] = useState('all');
    const [travelDate, setTravelDate] = useState('2027-04-15');
    const [travelers, setTravelers] = useState('2');
    const [tripStyle, setTripStyle] = useState('All');
    const [cardOffset, setCardOffset] = useState(0);

    function handleSearchSubmit(e) {
      e.preventDefault();
      onQuickFilter({
        destinationId: destination,
        category: tripStyle,
        travelDate,
        travelers: Number(travelers) || 2,
      });
    }

    function handleQuickCustom() {
      const selectedDest = destinations.find((d) => d.id === destination);
      onOpenBooking({
        mode: 'custom',
        preferredDestination: selectedDest ? selectedDest.name : '',
        travelDate,
        travelers: Number(travelers) || 2,
        category: tripStyle !== 'All' ? tripStyle : 'Mountain Treks',
      });
    }

    // Cycle 3 visible destination cards smoothly using Prev / Next controls
    const visibleCards = [0, 1, 2].map(
      (idx) => destinations[(cardOffset + idx) % destinations.length]
    );

    function handlePrevCards() {
      setCardOffset((prev) => (prev - 1 + destinations.length) % destinations.length);
    }

    function handleNextCards() {
      setCardOffset((prev) => (prev + 1) % destinations.length);
    }

    return h(
      'section',
      { id: 'top', className: 'hero', 'aria-label': 'Himalayan Yatra Tour Finder' },
      h('div', {
        className: 'hero-bg-photo',
        role: 'img',
        'aria-label': 'Snow-capped Himalayan peaks above alpine pine forests',
      }),
      /* FIX 9: Watermark removed */
      h('div', { className: 'hero-bg-overlay' }),
      /* FIX 3: Warm sunrise glow behind the traveler */
      h('div', { className: 'hero-sunrise-glow', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'hero-container' },
        // Centered Trust Badge (FIX 6)
        h(
          'div',
          { className: 'trust-badge-wrapper' },
          h(
            'div',
            { className: 'trust-badge' },
            h('span', { className: 'trust-dot', 'aria-hidden': 'true' }),
            h('span', null, h('strong', null, '18,500+'), ' Happy Yatris'),
            h('span', { className: 'trust-sep' }, '•'),
            h(
              'span',
              null,
              h('strong', null, '4.9'),
              ' ',
              h('span', { className: 'trust-star', 'aria-hidden': 'true' }, '★'),
              ' ',
              h('span', { style: { color: 'var(--text-muted)' } }, '(3,000+ Reviews)')
            )
          )
        ),
        // 3-Column Hero Grid
        h(
          'div',
          { className: 'hero-grid' },
          // LEFT COLUMN: Tour & Package Finder (FIX 1 & FIX 7)
          h(
            'aside',
            { className: 'finder-card', 'aria-labelledby': 'finder-heading' },
            h('p', { className: 'finder-kicker' }, 'Shimla’s Trusted Mountain Planners'),
            h('h1', { id: 'finder-heading', className: 'finder-title' }, 'TOUR & PACKAGE FINDER'),
            h(
              'form',
              { onSubmit: handleSearchSubmit },
              h(
                'div',
                { className: 'finder-form-group' },
                h('label', { htmlFor: 'hero-dest', className: 'finder-label' }, 'Where To?'),
                h(
                  'select',
                  {
                    id: 'hero-dest',
                    className: 'finder-control',
                    value: destination,
                    onChange: (e) => setDestination(e.target.value),
                  },
                  h('option', { value: 'all' }, 'All Himachal & Uttarakhand Destinations'),
                  destinations.map((d) =>
                    h('option', { key: d.id, value: d.id }, `${d.name} (${d.state})`)
                  )
                )
              ),
              h(
                'div',
                { className: 'finder-form-row' },
                h(
                  'div',
                  null,
                  h('label', { htmlFor: 'hero-date', className: 'finder-label' }, 'Departure Date'),
                  h('input', {
                    id: 'hero-date',
                    type: 'date',
                    min: '2026-01-01',
                    max: '2028-12-31',
                    className: 'finder-control',
                    value: travelDate,
                    onChange: (e) => setTravelDate(e.target.value),
                  })
                ),
                h(
                  'div',
                  null,
                  h('label', { htmlFor: 'hero-guests', className: 'finder-label' }, 'Travelers'),
                  h(
                    'select',
                    {
                      id: 'hero-guests',
                      className: 'finder-control',
                      value: travelers,
                      onChange: (e) => setTravelers(e.target.value),
                    },
                    ['1', '2', '4', '6', '8', '12+'].map((n) =>
                      h(
                        'option',
                        { key: n, value: n.replace('+', '') },
                        `${n} ${n === '1' ? 'Traveler' : 'Travelers'}`
                      )
                    )
                  )
                )
              ),
              h(
                'div',
                { className: 'finder-form-group' },
                h('label', { htmlFor: 'hero-style', className: 'finder-label' }, 'Trip Category'),
                h(
                  'select',
                  {
                    id: 'hero-style',
                    className: 'finder-control',
                    value: tripStyle,
                    onChange: (e) => setTripStyle(e.target.value),
                  },
                  categories.map((c) => h('option', { key: c, value: c }, c))
                )
              ),
              h(
                'div',
                { className: 'form-actions' },
                h(
                  'button',
                  { type: 'submit', className: 'btn-search' },
                  'Explore Packages'
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'btn-quote',
                    onClick: handleQuickCustom,
                  },
                  'Custom Quote'
                )
              )
            )
          ),

          // FIX 1: Transparent PNG cutout centered directly on mountain background (no box or overlay div)
          h(
            'div',
            { className: 'center-stage' },
            h(
              'div',
              { className: 'departures-pill' },
              h('span', { className: 'trust-dot', 'aria-hidden': 'true' }),
              h('span', null, '2026–27 Departures Open')
            ),
            h(
              'div',
              { className: 'traveler-wrapper' },
              h('img', {
                src: './assets/images/traveler-cutout.png',
                alt: 'Smiling Indian traveler holding a folded Himalayan trail map',
                className: 'traveler-img',
              })
            )
          ),

          // RIGHT COLUMN: Editorial Story + 3-Card Deck + Clean Carousel Controls (FIX 2)
          h(
            'div',
            { className: 'right-column' },
            h(
              'div',
              { className: 'editorial-box' },
              h(
                'h2',
                { className: 'editorial-heading' },
                'Sacred Peaks, Pine Valleys & Stories Worth the Climb.'
              ),
              h(
                'p',
                { className: 'editorial-copy' },
                'From Spiti’s moonland passes to Kedarnath’s morning aarti and romantic cedar chalets in Mashobra—crafted locally from The Mall Road, Shimla.'
              )
            ),
            h(
              'div',
              { className: 'cards-section' },
              h(
                'div',
                { className: 'destination-cards', id: 'destCarousel' },
                visibleCards.map((card) =>
                  h(
                    'button',
                    {
                      key: card.id,
                      type: 'button',
                      className: 'dest-card',
                      onClick: () => onSelectDestination(card.id),
                      title: `Filter packages for ${card.name}`,
                    },
                    h('img', { src: card.image, alt: `${card.name}, ${card.state}` }),
                    // FIX 4: Short single-line card label ("Kedarnath Ji")
                    h('span', { className: 'dest-card-label' }, card.shortName || card.name)
                  )
                )
              ),
              h(
                'div',
                { className: 'carousel-controls', 'aria-label': 'Destination card controls' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'carousel-btn',
                    'aria-label': 'Previous destinations',
                    onClick: handlePrevCards,
                  },
                  h(
                    'svg',
                    {
                      width: 15,
                      height: 15,
                      viewBox: '0 0 24 24',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: 2,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    },
                    h('polyline', { points: '15 18 9 12 15 6' })
                  )
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'carousel-btn',
                    'aria-label': 'Next destinations',
                    onClick: handleNextCards,
                  },
                  h(
                    'svg',
                    {
                      width: 15,
                      height: 15,
                      viewBox: '0 0 24 24',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: 2,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    },
                    h('polyline', { points: '9 18 15 12 9 6' })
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
