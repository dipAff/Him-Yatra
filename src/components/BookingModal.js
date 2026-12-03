/* ==========================================================================
   BookingModal Component
   Modal dialog for instant package reservation or custom trip request
   ========================================================================== */

(function () {
  const { useEffect, createElement: h } = React;

  window.BookingModal = function BookingModal({
    isOpen,
    initialData,
    packages,
    destinations,
    onClose,
    onOpenPrivacy,
  }) {
    const Icons = window.HimYatraIcons;
    const InquiryForm = window.InquiryForm;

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
        'aria-labelledby': 'booking-modal-title',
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
            'Him Yatra Shimla Desk'
          ),
          h(
            'h2',
            {
              id: 'booking-modal-title',
              style: { fontFamily: 'var(--font-display)', fontSize: '1.85rem', letterSpacing: '0.03em' },
            },
            'PLAN & RESERVE YOUR YATRA'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'modal-close-btn',
              'aria-label': 'Close booking dialog',
              onClick: onClose,
            },
            h(Icons.X, { size: 18 })
          )
        ),
        h(
          'div',
          { className: 'modal-scroll-body' },
          h(InquiryForm, {
            packages,
            destinations,
            initialData,
            idPrefix: 'modal',
            onOpenPrivacy,
          })
        )
      )
    );
  };
})();
