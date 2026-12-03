/* ==========================================================================
   Navbar Component
   ========================================================================== */

(function () {
  const { useState, useEffect, createElement: h } = React;

  window.Navbar = function Navbar({ business, onOpenBooking }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const Icons = window.HimYatraIcons;

    useEffect(() => {
      function handleScroll() {
        setScrolled(window.scrollY > 40);
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
      { label: 'Destinations', href: '#destinations' },
      { label: 'Packages', href: '#packages' },
      { label: 'Why Us', href: '#why-us' },
      { label: 'Reviews', href: '#testimonials' },
      { label: 'FAQ & Inquiry', href: '#faq-inquiry' },
    ];

    return h(
      'header',
      { className: `site-header${scrolled ? ' scrolled' : ''}` },
      h(
        'div',
        { className: 'navbar' },
        h(
          'a',
          { href: '#top', className: 'brand', 'aria-label': `${business.name} Home` },
          h('div', { className: 'brand-icon', 'aria-hidden': 'true' }, h(Icons.Mountain, { size: 19 })),
          h(
            'div',
            { className: 'brand-text' },
            h('strong', null, 'HIM YATRA'),
            h('span', null, 'SHIMLA • HP & UK')
          )
        ),
        h(
          'nav',
          { 'aria-label': 'Primary Navigation' },
          h(
            'ul',
            { className: 'nav-links' },
            navItems.map((item) =>
              h(
                'li',
                { key: item.href },
                h('a', { href: item.href }, item.label)
              )
            )
          )
        ),
        h(
          'div',
          { className: 'nav-actions' },
          h(
            'a',
            { href: `tel:${business.phone.replace(/\s+/g, '')}`, className: 'phone-pill' },
            h(Icons.Phone, { size: 14 }),
            h('span', null, business.phone)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'btn-nav-cta',
              onClick: () => onOpenBooking({ mode: 'custom' }),
            },
            'Plan Trip'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'mobile-menu-btn',
              'aria-label': menuOpen ? 'Close navigation menu' : 'Open navigation menu',
              'aria-expanded': menuOpen,
              onClick: () => setMenuOpen((prev) => !prev),
            },
            menuOpen ? h(Icons.X, { size: 20 }) : h(Icons.Menu, { size: 20 })
          )
        )
      ),
      h(
        'div',
        { className: `mobile-drawer${menuOpen ? ' open' : ''}` },
        h(
          'ul',
          { className: 'mobile-drawer-links' },
          navItems.map((item) =>
            h(
              'li',
              { key: item.href },
              h(
                'a',
                { href: item.href, onClick: () => setMenuOpen(false) },
                item.label
              )
            )
          )
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'btn btn-primary',
            style: { width: '100%' },
            onClick: () => {
              setMenuOpen(false);
              onOpenBooking({ mode: 'custom' });
            },
          },
          'Request Custom Itinerary'
        )
      )
    );
  };
})();
