/* ==========================================================================
   Navbar Component (Minimal Brand Header)
   ========================================================================== */

(function () {
  const { useState, useEffect, createElement: h } = React;

  window.Navbar = function Navbar({ business }) {
    const [scrolled, setScrolled] = useState(false);
    const Icons = window.HimYatraIcons;

    useEffect(() => {
      function handleScroll() {
        setScrolled(window.scrollY > 40);
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
        )
      )
    );
  };
})();
