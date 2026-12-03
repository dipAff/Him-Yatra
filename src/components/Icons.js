/* ==========================================================================
   Him Yatra — Crisp Inline SVG Icon Components (Zero External Dependencies)
   ========================================================================== */

(function () {
  const h = React.createElement;

  function makeIcon(paths, defaultSize = 18) {
    return function Icon({ size = defaultSize, className = '', strokeWidth = 2 }) {
      return h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          className,
          'aria-hidden': 'true',
        },
        ...paths
      );
    };
  }

  window.HimYatraIcons = {
    Mountain: makeIcon([
      h('path', { key: 1, d: 'm8 3 4 8 5-5 5 15H2L8 3z' }),
      h('path', { key: 2, d: 'M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19' }),
    ]),
    ArrowUpRight: makeIcon([
      h('path', { key: 1, d: 'M7 7h10v10' }),
      h('path', { key: 2, d: 'M7 17 17 7' }),
    ]),
    Phone: makeIcon([
      h('path', {
        key: 1,
        d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
      }),
    ]),
    Mail: makeIcon([
      h('rect', { key: 1, width: '20', height: '16', x: '2', y: '4', rx: '2' }),
      h('path', { key: 2, d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' }),
    ]),
    MapPin: makeIcon([
      h('path', { key: 1, d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
      h('circle', { key: 2, cx: '12', cy: '10', r: '3' }),
    ]),
    Calendar: makeIcon([
      h('rect', { key: 1, width: '18', height: '18', x: '3', y: '4', rx: '2', ry: '2' }),
      h('line', { key: 2, x1: '16', x2: '16', y1: '2', y2: '6' }),
      h('line', { key: 3, x1: '8', x2: '8', y1: '2', y2: '6' }),
      h('line', { key: 4, x1: '3', x2: '21', y1: '10', y2: '10' }),
    ]),
    Clock: makeIcon([
      h('circle', { key: 1, cx: '12', cy: '12', r: '10' }),
      h('polyline', { key: 2, points: '12 6 12 12 16 14' }),
    ]),
    Star: ({ size = 14 }) =>
      h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          'aria-hidden': 'true',
        },
        h('polygon', {
          points:
            '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
        })
      ),
    Check: makeIcon([h('polyline', { key: 1, points: '20 6 9 17 4 12' })]),
    X: makeIcon([
      h('path', { key: 1, d: 'M18 6 6 18' }),
      h('path', { key: 2, d: 'm6 6 12 12' }),
    ]),
    ChevronDown: makeIcon([h('path', { key: 1, d: 'm6 9 6 6 6-6' })]),
    Menu: makeIcon([
      h('line', { key: 1, x1: '4', x2: '20', y1: '12', y2: '12' }),
      h('line', { key: 2, x1: '4', x2: '20', y1: '6', y2: '6' }),
      h('line', { key: 3, x1: '4', x2: '20', y1: '18', y2: '18' }),
    ]),
    Compass: makeIcon([
      h('circle', { key: 1, cx: '12', cy: '12', r: '10' }),
      h('polygon', { key: 2, points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }),
    ]),
    Home: makeIcon([
      h('path', { key: 1, d: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }),
      h('polyline', { key: 2, points: '9 22 9 12 15 12 15 22' }),
    ]),
    Shield: makeIcon([
      h('path', { key: 1, d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10' }),
      h('path', { key: 2, d: 'm9 12 2 2 4-4' }),
    ]),
    Activity: makeIcon([h('path', { key: 1, d: 'M22 12h-4l-3 9L9 3l-3 9H2' })]),
    Sliders: makeIcon([
      h('line', { key: 1, x1: '4', x2: '21', y1: '6', y2: '6' }),
      h('line', { key: 2, x1: '4', x2: '21', y1: '12', y2: '12' }),
      h('line', { key: 3, x1: '4', x2: '21', y1: '18', y2: '18' }),
      h('circle', { key: 4, cx: '9', cy: '6', r: '2' }),
      h('circle', { key: 5, cx: '15', cy: '12', r: '2' }),
      h('circle', { key: 6, cx: '10', cy: '18', r: '2' }),
    ]),
    Users: makeIcon([
      h('path', { key: 1, d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }),
      h('circle', { key: 2, cx: '9', cy: '7', r: '4' }),
      h('path', { key: 3, d: 'M22 21v-2a4 4 0 0 0-3-3.87' }),
      h('path', { key: 4, d: 'M16 3.13a4 4 0 0 1 0 7.75' }),
    ]),
  };
})();
