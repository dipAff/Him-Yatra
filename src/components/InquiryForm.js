/* ==========================================================================
   InquiryForm Component (Hardened Shared Form)
   Supports "Reserve A Package" & "Request Custom Trip" with client-side
   sanitization, honeypot, rate-limit cooldown, DPDP consent & crypto ref IDs
   ========================================================================== */

(function () {
  const { useState, useEffect, useRef, createElement: h } = React;

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function sanitizeText(value, maxLen) {
    if (typeof value !== 'string') return '';
    return value
      .replace(/[\u0000-\u001F\u007F<>]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function generateRefCode() {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return 'HY-' + String(100000 + (buf[0] % 900000));
    }
    return 'HY-' + String(Date.now()).slice(-6);
  }

  function isValidIndianMobile(raw) {
    const cleaned = raw.replace(/[\s\-().]/g, '');
    const normalized = cleaned.replace(/^(\+91|91|0)/, '');
    return /^[6-9]\d{9}$/.test(normalized);
  }

  window.InquiryForm = function InquiryForm({
    packages,
    destinations,
    initialData,
    idPrefix = 'inline',
    onOpenPrivacy,
  }) {
    const Icons = window.HimYatraIcons;
    const [mode, setMode] = useState(initialData && initialData.mode ? initialData.mode : 'package');
    const [selectedPkgId, setSelectedPkgId] = useState(
      (initialData && initialData.packageId) || (packages[0] && packages[0].id) || ''
    );
    const [customDest, setCustomDest] = useState(
      (initialData && initialData.preferredDestination) || 'Shimla, Manali & Kasol'
    );
    const [travelDate, setTravelDate] = useState(
      (initialData && initialData.travelDate) || '2027-05-10'
    );
    const [travelers, setTravelers] = useState(
      String((initialData && initialData.travelers) || 2)
    );
    const [pickupCity, setPickupCity] = useState('Delhi NCR');
    const [stayTier, setStayTier] = useState('Deluxe Boutique');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [notes, setNotes] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [consentAccepted, setConsentAccepted] = useState(false);
    const [error, setError] = useState('');
    const [submittedRef, setSubmittedRef] = useState(null);
    const lastSubmittedAt = useRef(0);

    useEffect(() => {
      if (!initialData) return;
      if (initialData.mode) setMode(initialData.mode);
      if (initialData.packageId) setSelectedPkgId(initialData.packageId);
      if (initialData.preferredDestination) setCustomDest(initialData.preferredDestination);
      if (initialData.travelDate) setTravelDate(initialData.travelDate);
      if (initialData.travelers) setTravelers(String(initialData.travelers));
      setSubmittedRef(null);
      setError('');
    }, [initialData]);

    const activePkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
    const guestCount = Math.min(40, Math.max(1, parseInt(travelers, 10) || 2));
    const tierMultiplier = stayTier === 'Luxury Heritage' ? 1.25 : stayTier === 'Standard Clean' ? 0.9 : 1;
    const estimatedTotal = activePkg
      ? Math.round(activePkg.price * tierMultiplier * guestCount)
      : 0;

    function handleSubmit(e) {
      e.preventDefault();

      // Silent drop for automated spam bots filling the hidden honeypot field
      if (honeypot.trim() !== '') {
        setSubmittedRef({
          refCode: 'HY-000000',
          summary: 'Received',
          guestCount,
          travelDate,
          pickupCity,
          fullName: 'Guest',
          phone: 'Verified',
        });
        return;
      }

      const now = Date.now();
      if (now - lastSubmittedAt.current < 30000) {
        setError('Please wait 30 seconds before sending another inquiry.');
        return;
      }

      const safeName = sanitizeText(fullName, 80);
      const safePhone = sanitizeText(phone, 20);
      const safeEmail = sanitizeText(email, 120);
      const safeDest = sanitizeText(customDest, 120);
      const safeNotes = sanitizeText(notes, 500);

      if (safeName.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }

      if (!isValidIndianMobile(safePhone)) {
        setError('Please enter a valid 10-digit Indian mobile/WhatsApp number (starting 6–9).');
        return;
      }

      if (safeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(safeEmail)) {
        setError('Please enter a valid email address or leave it blank.');
        return;
      }

      if (mode === 'custom' && safeDest.length < 3) {
        setError('Please enter at least one destination you want to cover.');
        return;
      }

      if (!consentAccepted) {
        setError('Please accept the privacy consent checkbox before submitting.');
        return;
      }

      setError('');
      lastSubmittedAt.current = now;
      const refCode = generateRefCode();

      setSubmittedRef({
        refCode,
        mode,
        summary: mode === 'package' && activePkg ? activePkg.title : safeDest,
        guestCount,
        travelDate,
        pickupCity,
        fullName: safeName,
        phone: safePhone,
        notes: safeNotes,
      });
    }

    if (submittedRef) {
      return h(
        'div',
        { className: 'success-box' },
        h('div', { className: 'success-badge' }, h(Icons.Check, { size: 28 })),
        h(
          'h4',
          { style: { fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.45rem' } },
          'Inquiry Confirmed — ',
          submittedRef.refCode
        ),
        h(
          'p',
          { style: { fontSize: '0.9rem', color: 'var(--color-ink-muted)', marginBottom: '1rem' } },
          `Thank you, ${submittedRef.fullName}! Our Shimla trip coordinator will WhatsApp & call ${submittedRef.phone} within 30 minutes with your detailed ${submittedRef.summary} itinerary for ${submittedRef.guestCount} travelers (${submittedRef.travelDate}, Ex-${submittedRef.pickupCity}).`
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'btn btn-outline-dark btn-sm',
            onClick: () => {
              setSubmittedRef(null);
              setNotes('');
            },
          },
          'Submit Another Request'
        )
      );
    }

    return h(
      'form',
      { onSubmit: handleSubmit, noValidate: true, method: 'post', autoComplete: 'on' },
      // Honeypot field for bot deterrence
      h(
        'div',
        { className: 'hp-field', 'aria-hidden': 'true' },
        h('label', { htmlFor: `${idPrefix}-company-fax` }, 'Leave this field empty'),
        h('input', {
          id: `${idPrefix}-company-fax`,
          name: 'company_fax',
          type: 'text',
          tabIndex: -1,
          autoComplete: 'off',
          value: honeypot,
          onChange: (e) => setHoneypot(e.target.value),
        })
      ),
      h(
        'div',
        { className: 'mode-switch', role: 'tablist', 'aria-label': 'Booking mode' },
        h(
          'button',
          {
            type: 'button',
            role: 'tab',
            'aria-selected': mode === 'package',
            className: `mode-tab${mode === 'package' ? ' active' : ''}`,
            onClick: () => setMode('package'),
          },
          'Reserve A Package'
        ),
        h(
          'button',
          {
            type: 'button',
            role: 'tab',
            'aria-selected': mode === 'custom',
            className: `mode-tab${mode === 'custom' ? ' active' : ''}`,
            onClick: () => setMode('custom'),
          },
          'Request Custom Trip'
        )
      ),
      h(
        'div',
        { className: 'form-grid' },
        mode === 'package'
          ? h(
              'div',
              { className: 'form-group full' },
              h('label', { className: 'form-label', htmlFor: `${idPrefix}-pkg` }, 'Select Tour Package'),
              h(
                'select',
                {
                  id: `${idPrefix}-pkg`,
                  className: 'form-control',
                  value: selectedPkgId,
                  onChange: (e) => setSelectedPkgId(e.target.value),
                },
                packages.map((pkg) =>
                  h(
                    'option',
                    { key: pkg.id, value: pkg.id },
                    `${pkg.title} (${pkg.duration} • ${formatINR(pkg.price)}/pp)`
                  )
                )
              )
            )
          : h(
              'div',
              { className: 'form-group full' },
              h(
                'label',
                { className: 'form-label', htmlFor: `${idPrefix}-custom-dest` },
                'Destinations You Want To Cover'
              ),
              h('input', {
                id: `${idPrefix}-custom-dest`,
                type: 'text',
                maxLength: 120,
                autoComplete: 'off',
                className: 'form-control',
                placeholder: 'e.g., Spiti + Chandratal, or Kedarnath + Auli',
                value: customDest,
                list: `${idPrefix}-dest-suggestions`,
                onChange: (e) => setCustomDest(e.target.value),
              }),
              h(
                'datalist',
                { id: `${idPrefix}-dest-suggestions` },
                destinations.map((d) => h('option', { key: d.id, value: `${d.name}, ${d.state}` }))
              )
            ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-date` }, 'Preferred Start Date'),
          h('input', {
            id: `${idPrefix}-date`,
            type: 'date',
            min: '2026-01-01',
            max: '2028-12-31',
            className: 'form-control',
            value: travelDate,
            onChange: (e) => setTravelDate(e.target.value),
          })
        ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-guests` }, 'No. of Travelers'),
          h('input', {
            id: `${idPrefix}-guests`,
            type: 'number',
            min: 1,
            max: 40,
            className: 'form-control',
            value: travelers,
            onChange: (e) => setTravelers(e.target.value),
          })
        ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-pickup` }, 'Pickup City'),
          h(
            'select',
            {
              id: `${idPrefix}-pickup`,
              className: 'form-control',
              value: pickupCity,
              onChange: (e) => setPickupCity(e.target.value),
            },
            ['Delhi NCR', 'Chandigarh', 'Shimla / Kalka', 'Haridwar / Dehradun', 'Direct Join'].map(
              (city) => h('option', { key: city, value: city }, city)
            )
          )
        ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-tier` }, 'Stay Category'),
          h(
            'select',
            {
              id: `${idPrefix}-tier`,
              className: 'form-control',
              value: stayTier,
              onChange: (e) => setStayTier(e.target.value),
            },
            ['Standard Clean', 'Deluxe Boutique', 'Luxury Heritage'].map((tier) =>
              h('option', { key: tier, value: tier }, tier)
            )
          )
        ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-name` }, 'Full Name *'),
          h('input', {
            id: `${idPrefix}-name`,
            type: 'text',
            required: true,
            maxLength: 80,
            autoComplete: 'name',
            className: 'form-control',
            placeholder: 'e.g., Aarav Sharma',
            value: fullName,
            onChange: (e) => setFullName(e.target.value),
          })
        ),
        h(
          'div',
          { className: 'form-group' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-phone` }, 'WhatsApp / Phone *'),
          h('input', {
            id: `${idPrefix}-phone`,
            type: 'tel',
            inputMode: 'tel',
            required: true,
            maxLength: 20,
            autoComplete: 'tel',
            className: 'form-control',
            placeholder: '+91 98XXXXXXXX',
            value: phone,
            onChange: (e) => setPhone(e.target.value),
          })
        ),
        h(
          'div',
          { className: 'form-group full' },
          h('label', { className: 'form-label', htmlFor: `${idPrefix}-email` }, 'Email (Optional)'),
          h('input', {
            id: `${idPrefix}-email`,
            type: 'email',
            maxLength: 120,
            autoComplete: 'email',
            className: 'form-control',
            placeholder: 'you@example.com',
            value: email,
            onChange: (e) => setEmail(e.target.value),
          })
        ),
        h(
          'div',
          { className: 'form-group full' },
          h(
            'label',
            { className: 'form-label', htmlFor: `${idPrefix}-notes` },
            'Special Requests (Honeymoon decor, Senior care, Heli pass, Veg/Jain food)'
          ),
          h('textarea', {
            id: `${idPrefix}-notes`,
            rows: 2,
            maxLength: 500,
            autoComplete: 'off',
            className: 'form-control',
            placeholder: 'Share kids ages, room preferences, or custom stops...',
            value: notes,
            onChange: (e) => setNotes(e.target.value),
          })
        )
      ),
      mode === 'package' &&
        activePkg &&
        h(
          'div',
          { className: 'estimate-box' },
          h(
            'span',
            { style: { fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-muted)' } },
            `Estimated Total (${guestCount} ${guestCount === 1 ? 'Traveler' : 'Travelers'} • ${stayTier})`
          ),
          h('strong', null, formatINR(estimatedTotal))
        ),
      h(
        'label',
        { className: 'consent-row', htmlFor: `${idPrefix}-dpdp-consent` },
        h('input', {
          id: `${idPrefix}-dpdp-consent`,
          type: 'checkbox',
          checked: consentAccepted,
          onChange: (e) => setConsentAccepted(e.target.checked),
        }),
        h(
          'span',
          null,
          'I consent to Him Yatra using my contact details solely to send this trip quote & coordinate permits under our ',
          h(
            'button',
            {
              type: 'button',
              className: 'consent-link',
              onClick: () => {
                if (typeof onOpenPrivacy === 'function') onOpenPrivacy();
              },
            },
            'Privacy Policy (DPDP Act)'
          ),
          '.'
        )
      ),
      error &&
        h(
          'p',
          {
            role: 'alert',
            style: {
              color: 'var(--color-warning)',
              fontSize: '0.82rem',
              fontWeight: 700,
              marginTop: '0.75rem',
            },
          },
          error
        ),
      h(
        'button',
        {
          type: 'submit',
          className: 'btn btn-primary',
          style: { width: '100%', marginTop: '1.1rem' },
        },
        h('span', null, mode === 'package' ? 'Confirm Package Inquiry' : 'Get Custom Itinerary Quote'),
        h(Icons.ArrowUpRight, { size: 15 })
      )
    );
  };
})();
