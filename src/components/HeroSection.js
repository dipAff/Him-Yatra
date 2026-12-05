/* ==========================================================================
   HeroSection Component
   Kedarnath Temple Full-Bleed Hero + Left Finder Stack + Bottom-Right Scrollable Destinations
   ========================================================================== */

(function () {
  const { useState, useRef, createElement: h } = React;

  window.HeroSection = function HeroSection({
    destinations,
    categories,
    onQuickFilter,
    onOpenBooking,
    onSelectDestination,
  }) {
    const [destination, setDestination] = useState('kedarnath-yatra');
    const [travelDate, setTravelDate] = useState('2027-05-15');
    const [travelers, setTravelers] = useState('2');
    const [tripStyle, setTripStyle] = useState('Spiritual Yatras');
    const destTrackRef = useRef(null);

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
        preferredDestination: selectedDest ? selectedDest.name : 'Kedarnath & Tungnath',
        travelDate,
        travelers: Number(travelers) || 2,
        category: tripStyle !== 'All' ? tripStyle : 'Spiritual Yatras',
      });
    }

    function scrollDestinations(direction) {
      if (!destTrackRef.current) return;
      destTrackRef.current.scrollBy({
        left: direction * 280,
        behavior: 'smooth',
      });
    }

    return h(
      'section',
      { id: 'top', className: 'hero', 'aria-label': 'Him Yatra Hero' },

      /* 1. Full-Bleed Kedarnath Temple Background */
      h(
        'div',
        { className: 'hero-media' },
        h('img', {
          src: './images/kedarnath.jpg',
          alt: 'Golden sunrise over Kedarnath Temple and snow-capped Garhwal peaks',
          className: 'hero-bg-photo',
        }),
        h('div', { className: 'hero-bg-overlay', 'aria-hidden': 'true' })
      ),

      /* 2. Hero Foreground Content Container */
      h(
        'div',
        { className: 'hero-container' },
        h(
          'div',
          { className: 'hero-stage' },

          /* Left Column Stack: Headline + Book Now CTA + Compact Tour Finder */
          h(
            'div',
            { className: 'hero-left-stack' },
            h(
              'div',
              { className: 'hero-headline-block' },
              h('h1', { className: 'hero-main-title' }, 'HIM YATRA'),
              h(
                'p',
                { className: 'hero-main-subtitle' },
                'Sacred Peaks. Unforgettable Journey.'
              ),
              h(
                'a',
                { href: '#book', className: 'btn-book-now' },
                'Book Now'
              )
            ),

            /* Compact Glass Tour & Package Finder */
            h(
              'aside',
              { className: 'finder-card', 'aria-labelledby': 'finder-heading' },
              h('p', { className: 'finder-kicker' }, 'Shimla’s Trusted Mountain Planners'),
              h('h2', { id: 'finder-heading', className: 'finder-title' }, 'TOUR & PACKAGE FINDER'),
              h(
                'form',
                { onSubmit: handleSearchSubmit },
                h(
                  'div',
                  { className: 'finder-form-row' },
                  h(
                    'div',
                    null,
                    h('label', { htmlFor: 'hero-dest', className: 'finder-label' }, 'Where To?'),
                    h(
                      'select',
                      {
                        id: 'hero-dest',
                        className: 'finder-control',
                        value: destination,
                        onChange: (e) => setDestination(e.target.value),
                      },
                      h('option', { value: 'all' }, 'All Destinations'),
                      destinations.map((d) =>
                        h('option', { key: d.id, value: d.id }, `${d.name} (${d.state})`)
                      )
                    )
                  ),
                  h(
                    'div',
                    null,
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
                  { className: 'form-actions-inline' },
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
            )
          ),

          /* Bottom-Right Scrollable Destinations Strip (Marked Area) */
          h(
            'div',
            { className: 'hero-destinations-widget', 'aria-label': 'Scrollable Destinations' },
            h(
              'div',
              { className: 'hero-dest-header' },
              h('span', { className: 'hero-dest-heading' }, 'Destinations'),
              h(
                'div',
                { className: 'hero-dest-arrows' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'hero-dest-arrow-btn',
                    'aria-label': 'Scroll destinations left',
                    onClick: () => scrollDestinations(-1),
                  },
                  h(
                    'svg',
                    {
                      width: 15,
                      height: 15,
                      viewBox: '0 0 24 24',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: 2.2,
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
                    className: 'hero-dest-arrow-btn',
                    'aria-label': 'Scroll destinations right',
                    onClick: () => scrollDestinations(1),
                  },
                  h(
                    'svg',
                    {
                      width: 15,
                      height: 15,
                      viewBox: '0 0 24 24',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: 2.2,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    },
                    h('polyline', { points: '9 18 15 12 9 6' })
                  )
                )
              )
            ),
            h(
              'div',
              { className: 'hero-dest-track', ref: destTrackRef },
              destinations.map((dest) =>
                h(
                  'button',
                  {
                    key: dest.id,
                    type: 'button',
                    className: 'hero-dest-card',
                    onClick: () => {
                      if (typeof onSelectDestination === 'function') {
                        onSelectDestination(dest.id);
                      }
                    },
                    title: `Explore ${dest.name}`,
                  },
                  h('img', { src: dest.image, alt: `${dest.name}, ${dest.state}` }),
                  h(
                    'div',
                    { className: 'hero-dest-card-meta' },
                    h('span', { className: 'hero-dest-card-title' }, dest.name),
                    h('span', { className: 'hero-dest-card-state' }, dest.state)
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
