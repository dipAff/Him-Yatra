/* ==========================================================================
   PrivacyModal Component
   India DPDP Act 2023 Privacy Policy & Cookie Notice
   ========================================================================== */

(function () {
  const { useEffect, createElement: h } = React;

  window.PrivacyModal = function PrivacyModal({ isOpen, business, onClose }) {
    const Icons = window.HimYatraIcons;

    useEffect(() => {
      if (!isOpen) return undefined;
      function handleKeyDown(e) {
        if (e.key === 'Escape') onClose();
      }
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return h(
      'div',
      {
        className: 'modal-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'privacy-modal-title',
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        },
      },
      h(
        'div',
        { className: 'modal-dialog compact' },
        h(
          'div',
          {
            style: {
              background: 'var(--bg-base)',
              color: 'var(--text-primary)',
              padding: '1.4rem 1.75rem',
              position: 'relative',
            },
          },
          h(
            'span',
            {
              className: 'eyebrow',
              style: { color: 'var(--accent-gold)', marginBottom: '0.3rem' },
            },
            'India DPDP Act 2023 Notice'
          ),
          h(
            'h2',
            {
              id: 'privacy-modal-title',
              style: {
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                letterSpacing: '0.03em',
              },
            },
            'PRIVACY & COOKIE POLICY'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'modal-close-btn',
              'aria-label': 'Close privacy policy dialog',
              onClick: onClose,
            },
            h(Icons.X, { size: 18 })
          )
        ),
        h(
          'div',
          {
            className: 'modal-scroll-body',
            style: { fontSize: '0.88rem', color: 'var(--color-ink-muted)', display: 'grid', gap: '1rem' },
          },
          h(
            'div',
            null,
            h('strong', { style: { color: 'var(--color-ink)', display: 'block', marginBottom: '0.25rem' } }, '1. Minimal Data Collection'),
            'We collect only the details strictly required to prepare your tour quote and statutory hill permits: your name, WhatsApp/mobile number, optional email address, travel dates, group size, and trip preferences.'
          ),
          h(
            'div',
            null,
            h('strong', { style: { color: 'var(--color-ink)', display: 'block', marginBottom: '0.25rem' } }, '2. Purpose Limitation & Retention'),
            `Your inquiry data is used solely by ${business.name} coordinators to share itineraries, arrange Spiti/Rohtang/Chardham permits if booked, and provide trip support. We never sell or rent traveler contact details to third-party marketers.`
          ),
          h(
            'div',
            null,
            h('strong', { style: { color: 'var(--color-ink)', display: 'block', marginBottom: '0.25rem' } }, '3. Cookies & Analytics'),
            'This website sets zero advertising or cross-site tracking cookies. Only essential browser state is used while you browse packages and complete an inquiry.'
          ),
          h(
            'div',
            null,
            h('strong', { style: { color: 'var(--color-ink)', display: 'block', marginBottom: '0.25rem' } }, '4. Your Rights & Grievance Officer'),
            `Under India’s Digital Personal Data Protection (DPDP) Act, 2023, you may request access, correction, or erasure of your inquiry records at any time by emailing ${business.email} or writing to ${business.address}.`
          )
        ),
        h(
          'div',
          { className: 'modal-footer-bar', style: { justifyContent: 'flex-end' } },
          h(
            'button',
            { type: 'button', className: 'btn btn-primary btn-sm', onClick: onClose },
            'Close Policy'
          )
        )
      )
    );
  };
})();
