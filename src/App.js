/* ==========================================================================
   Him Yatra — Root React Application
   ========================================================================== */

(function () {
  const { useState, createElement: h, Fragment } = React;

  function App() {
    const data = window.HIM_YATRA_DATA;
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeDestinationId, setActiveDestinationId] = useState('all');
    const [itineraryPkg, setItineraryPkg] = useState(null);
    const [privacyOpen, setPrivacyOpen] = useState(false);
    const [bookingModalState, setBookingModalState] = useState({
      isOpen: false,
      initialData: null,
    });

    function scrollToPackages() {
      const el = document.getElementById('packages');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function handleSelectDestination(destId) {
      setActiveDestinationId(destId);
      setActiveCategory('All');
      scrollToPackages();
    }

    function handleQuickFilter({ destinationId, category }) {
      setActiveDestinationId(destinationId || 'all');
      setActiveCategory(category || 'All');
      scrollToPackages();
    }

    function handleOpenBooking(initialData) {
      setBookingModalState({
        isOpen: true,
        initialData: initialData || { mode: 'custom' },
      });
    }

    function handleBookPackage(pkg) {
      handleOpenBooking({
        mode: 'package',
        packageId: pkg.id,
      });
    }

    return h(
      Fragment,
      null,
      h(window.Navbar, {
        business: data.business,
        onOpenBooking: handleOpenBooking,
      }),
      h(
        'main',
        null,
        h(window.HeroSection, {
          destinations: data.destinations,
          categories: data.categories,
          onQuickFilter: handleQuickFilter,
          onOpenBooking: handleOpenBooking,
          onSelectDestination: handleSelectDestination,
        }),
        h(window.StatsStrip, { stats: data.stats }),
        h(window.DestinationsSection, {
          destinations: data.destinations,
          onSelectDestination: handleSelectDestination,
        }),
        h(window.PackagesSection, {
          packages: data.packages,
          categories: data.categories,
          activeCategory,
          onCategoryChange: setActiveCategory,
          activeDestinationId,
          destinations: data.destinations,
          onClearDestination: () => setActiveDestinationId('all'),
          onViewItinerary: setItineraryPkg,
          onBookPackage: handleBookPackage,
        }),
        h(window.WhyChooseUsSection, {
          items: data.whyChooseUs,
          onOpenBooking: handleOpenBooking,
        }),
        h(window.TestimonialsSection, { testimonials: data.testimonials }),
        h(window.FaqAndInquirySection, {
          faqs: data.faqs,
          packages: data.packages,
          destinations: data.destinations,
          onOpenPrivacy: () => setPrivacyOpen(true),
        })
      ),
      h(window.Footer, {
        business: data.business,
        categories: data.categories,
        onSelectCategory: setActiveCategory,
        onOpenBooking: handleOpenBooking,
        onOpenPrivacy: () => setPrivacyOpen(true),
      }),
      h(window.PackageDetailModal, {
        pkg: itineraryPkg,
        onClose: () => setItineraryPkg(null),
        onReserve: handleBookPackage,
      }),
      h(window.BookingModal, {
        isOpen: bookingModalState.isOpen,
        initialData: bookingModalState.initialData,
        packages: data.packages,
        destinations: data.destinations,
        onClose: () => setBookingModalState((prev) => ({ ...prev, isOpen: false })),
        onOpenPrivacy: () => {
          setBookingModalState((prev) => ({ ...prev, isOpen: false }));
          setPrivacyOpen(true);
        },
      }),
      h(window.PrivacyModal, {
        isOpen: privacyOpen,
        business: data.business,
        onClose: () => setPrivacyOpen(false),
      })
    );
  }

  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(h(App));
  }
})();
