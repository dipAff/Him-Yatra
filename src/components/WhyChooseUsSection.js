/* ==========================================================================
   WhyChooseUsSection Component (Dark Editorial Split Showcase)
   ========================================================================== */

(function () {
  const h = React.createElement;

  window.WhyChooseUsSection = function WhyChooseUsSection({ items, onOpenBooking }) {
    const Icons = window.HimYatraIcons;

    const iconMap = {
      compass: Icons.Compass,
      home: Icons.Home,
      shield: Icons.Shield,
      activity: Icons.Activity,
      sliders: Icons.Sliders,
      users: Icons.Users,
    };

    return h(
      'section',
      { id: 'why-us', className: 'why-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'why-header' },
          h('span', { className: 'eyebrow' }, 'Why Travel With Him Yatra'),
          h('h2', { className: 'why-title' }, 'A Full Toolkit For Every Mountain Trip'),
          h(
            'p',
            { className: 'why-subtitle' },
            'Born on The Mall Road in Shimla, we run our own fleet, vet every homestay personally, and stay on call 24/7 while you are in the hills.'
          )
        ),
        h(
          'div',
          { className: 'why-grid' },
          h(
            'div',
            { className: 'why-showcase-card' },
            h('img', {
              src: './assets/images/why-us-toolkit.jpg',
              alt: 'Prepared mountain expedition kit overlooking green Himalayan valley',
              loading: 'lazy',
            }),
            h(
              'div',
              { className: 'why-showcase-overlay' },
              h('h3', null, 'Local Operations. Zero Middlemen.'),
              h(
                'p',
                null,
                'Unlike metro aggregators, our Shimla and Haridwar ground teams handle permits, weather rerouting, and warm hospitality firsthand.'
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn-primary',
                  onClick: () => onOpenBooking({ mode: 'custom' }),
                },
                h('span', null, 'Speak With A Mountain Planner'),
                h(Icons.ArrowUpRight, { size: 15 })
              )
            )
          ),
          h(
            'div',
            { className: 'why-list' },
            items.map((item) => {
              const IconComp = iconMap[item.icon] || Icons.Compass;
              return h(
                'div',
                { key: item.id, className: 'why-item' },
                h('div', { className: 'why-icon-box' }, h(IconComp, { size: 20 })),
                h(
                  'div',
                  { className: 'why-item-content' },
                  h('h3', null, item.title),
                  h('p', null, item.description)
                )
              );
            })
          )
        )
      )
    );
  };
})();
