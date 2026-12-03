/* ==========================================================================
   TestimonialsSection Component
   ========================================================================== */

(function () {
  const h = React.createElement;

  window.TestimonialsSection = function TestimonialsSection({ testimonials }) {
    const Icons = window.HimYatraIcons;

    return h(
      'section',
      { id: 'testimonials', className: 'testimonials-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'testimonials-header' },
          h('h2', null, 'Trusted By Explorers Everywhere'),
          h(
            'p',
            null,
            'Verified reviews from families, couples, yatris, and weekend trekkers across India.'
          )
        ),
        h(
          'div',
          { className: 'testimonials-grid' },
          testimonials.map((t) =>
            h(
              'article',
              { key: t.id, className: 'testimonial-card' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'testimonial-stars', 'aria-label': `${t.rating} out of 5 stars` },
                  Array.from({ length: t.rating }).map((_, idx) =>
                    h(Icons.Star, { key: idx, size: 14 })
                  )
                ),
                h('p', { className: 'testimonial-quote' }, `“${t.quote}”`)
              ),
              h(
                'div',
                { className: 'testimonial-author' },
                h('div', { className: 'author-avatar', 'aria-hidden': 'true' }, t.initials),
                h(
                  'div',
                  { className: 'author-meta' },
                  h('strong', null, t.name),
                  h('span', null, `${t.city} • ${t.trip}`)
                )
              )
            )
          )
        )
      )
    );
  };
})();
