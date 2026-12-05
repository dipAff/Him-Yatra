/* ==========================================================================
   FaqAndInquirySection Component
   Interactive React FAQ Accordion + Inline Booking & Custom Trip Form
   ========================================================================== */

(function () {
  const { useState, createElement: h } = React;

  window.FaqAndInquirySection = function FaqAndInquirySection({
    faqs,
    packages,
    destinations,
    onOpenPrivacy,
  }) {
    const [openId, setOpenId] = useState(faqs[0] ? faqs[0].id : null);
    const Icons = window.HimYatraIcons;
    const InquiryForm = window.InquiryForm;

    function toggleFaq(id) {
      setOpenId((prev) => (prev === id ? null : id));
    }

    return h(
      'section',
      { id: 'faq-inquiry', className: 'faq-inquiry-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'faq-inquiry-grid' },
          h(
            'div',
            null,
            h(
              'div',
              { className: 'faq-header' },
              h('span', { className: 'eyebrow' }, 'Mountain Travel Clarity'),
              h('h2', null, 'Frequently Asked Questions')
            ),
            h(
              'div',
              { className: 'faq-list' },
              faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return h(
                  'div',
                  { key: faq.id, className: `faq-item${isOpen ? ' open' : ''}` },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'faq-trigger',
                      'aria-expanded': isOpen,
                      onClick: () => toggleFaq(faq.id),
                    },
                    h('span', null, faq.q),
                    h('span', { className: 'faq-icon', 'aria-hidden': 'true' }, h(Icons.ChevronDown, { size: 16 }))
                  ),
                  h(
                    'div',
                    { className: 'faq-panel' },
                    h('p', { className: 'faq-answer' }, faq.a)
                  )
                );
              })
            )
          ),
          h(
            'div',
            { id: 'book', className: 'custom-trip-panel' },
            h('h3', null, 'Reserve Or Customize'),
            h(
              'p',
              null,
              'Lock a fixed departure seat or request a tailor-made Himachal & Uttarakhand quote from our Shimla desk.'
            ),
            h(InquiryForm, {
              packages,
              destinations,
              idPrefix: 'section',
              onOpenPrivacy,
            })
          )
        )
      )
    );
  };
})();
