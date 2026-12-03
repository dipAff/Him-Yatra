/* ==========================================================================
   Footer Component
   ========================================================================== */

(function () {
  const h = React.createElement;

  window.Footer = function Footer({ business, categories, onSelectCategory, onOpenBooking, onOpenPrivacy }) {
    const Icons = window.HimYatraIcons;

    return h(
      'footer',
      { className: 'site-footer' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'footer-grid' },
          h(
            'div',
            null,
            h(
              'a',
              { href: '#top', className: 'brand-logo' },
              h('span', { className: 'brand-mark' }, h(Icons.Mountain, { size: 19 })),
              h(
                'span',
                { className: 'brand-text' },
                h('span', { className: 'brand-name' }, business.name),
                h('span', { className: 'brand-sub' }, 'Himachal & Uttarakhand')
              )
            ),
            h(
              'p',
              { className: 'footer-brand-desc' },
              'Curated Himalayan treks, Chardham & Kedarnath Yatras, weekend mountain resets, and private pine-valley honeymoons operated directly from Shimla.'
            ),
            h(
              'div',
              { className: 'footer-advisory-pill' },
              h(Icons.Shield, { size: 14 }),
              h('span', null, business.regNo)
            )
          ),
          h(
            'div',
            { className: 'footer-col' },
            h('h4', null, 'Tour Categories'),
            h(
              'ul',
              { className: 'footer-links' },
              categories
                .filter((c) => c !== 'All')
                .map((cat) =>
                  h(
                    'li',
                    { key: cat },
                    h(
                      'button',
                      {
                        type: 'button',
                        onClick: () => {
                          onSelectCategory(cat);
                          const el = document.getElementById('packages');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        },
                      },
                      cat
                    )
                  )
                )
            )
          ),
          h(
            'div',
            { className: 'footer-col' },
            h('h4', null, 'Quick Links'),
            h(
              'ul',
              { className: 'footer-links' },
              h('li', null, h('a', { href: '#destinations' }, 'Popular Destinations')),
              h('li', null, h('a', { href: '#packages' }, 'All Tour Packages')),
              h('li', null, h('a', { href: '#why-us' }, 'Why Choose Him Yatra')),
              h('li', null, h('a', { href: '#testimonials' }, 'Traveler Reviews')),
              h(
                'li',
                null,
                h(
                  'button',
                  { type: 'button', onClick: () => onOpenBooking({ mode: 'custom' }) },
                  'Request Custom Quote'
                )
              ),
              h(
                'li',
                null,
                h(
                  'button',
                  { type: 'button', onClick: onOpenPrivacy },
                  'Privacy & Cookie Policy'
                )
              )
            )
          ),
          h(
            'div',
            { className: 'footer-col' },
            h('h4', null, 'Shimla Head Office'),
            h(
              'ul',
              { className: 'footer-contact-list' },
              h(
                'li',
                null,
                h(Icons.MapPin, { size: 16 }),
                h('span', null, business.address)
              ),
              h(
                'li',
                null,
                h(Icons.Phone, { size: 16 }),
                h('a', { href: `tel:${business.phone.replace(/\s+/g, '')}` }, business.phone)
              ),
              h(
                'li',
                null,
                h(Icons.Mail, { size: 16 }),
                h('a', { href: `mailto:${business.email}` }, business.email)
              ),
              h(
                'li',
                null,
                h(Icons.Clock, { size: 16 }),
                h('span', null, business.hours)
              )
            )
          )
        ),
        h(
          'div',
          { className: 'footer-bottom' },
          h('span', null, `© ${new Date().getFullYear()} ${business.name} Tours & Travels Pvt. Ltd. All rights reserved.`),
          h('span', null, 'Crafted in Shimla for Explorers Across India')
        )
      )
    );
  };
})();
