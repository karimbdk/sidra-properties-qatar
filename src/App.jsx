import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PropertyModal from './components/PropertyModal';
import BookingModal from './components/BookingModal';
import FavoritesDrawer from './components/FavoritesDrawer';

import HomeView from './views/HomeView';
import PropertiesView from './views/PropertiesView';
import AreasView from './views/AreasView';
import InvestmentView from './views/InvestmentView';
import ListPropertyView from './views/ListPropertyView';
import ServicesView from './views/ServicesView';
import AboutView from './views/AboutView';
import AdminView from './views/AdminView';

import arTranslations from './i18n/ar.json';
import enTranslations from './i18n/en.json';
import { properties as initialProperties } from './data/properties';

export default function App() {
  const [lang, setLang] = useState('ar');
  const [currentView, setCurrentView] = useState('home');
  const [properties, setProperties] = useState(initialProperties);
  
  // Modals & Drawers:
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingProperty, setBookingProperty] = useState(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Search prefill state when coming from Hero:
  const [searchFilters, setSearchFilters] = useState(null);

  // Favorites:
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('sidra_favorites');
      return saved ? JSON.parse(saved) : ['SID-R-1024', 'SID-S-2088'];
    } catch {
      return ['SID-R-1024', 'SID-S-2088'];
    }
  });

  // Leads for Admin / CRM:
  const [leads, setLeads] = useState([
    {
      id: 'lead-101',
      name: 'عبدالله السليطي',
      phone: '+974 5522 3344',
      email: 'a.sulaiti@example.qa',
      propertyId: 'SID-R-1024',
      propertyTitle: 'شقة بإطلالة بحرية في لوسيل مارينا',
      status: 'new',
      notes: 'يفضل المعاينة خلال عطلة نهاية الأسبوع صباحاً',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'lead-102',
      name: 'Michael Reynolds',
      phone: '+974 3311 8899',
      email: 'm.reynolds@finance.qa',
      propertyId: 'SID-S-2088',
      propertyTitle: 'High-Yield Investment Apartment in Porto Arabia',
      status: 'contacted',
      notes: 'Interested in ROI breakdown and freehold residency procedures',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'lead-103',
      name: 'غانم الهاجري',
      phone: '+974 6644 1122',
      email: 'ghanim@corp.qa',
      propertyId: 'SID-C-3012',
      propertyTitle: 'مكتب تجاري بالخليج الغربي',
      status: 'viewing_scheduled',
      notes: 'معاينة حضورية يوم الأحد الساعة 11:00 صباحاً',
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ]);

  useEffect(() => {
    localStorage.setItem('sidra_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = lang === 'ar' ? arTranslations : enTranslations;

  const handleToggleFavorite = (propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId) 
        : [...prev, propertyId]
    );
  };

  const handleOpenBooking = (property = null) => {
    setBookingProperty(property);
    setIsBookingOpen(true);
  };

  const handleBookingSubmitted = (bookingData) => {
    const newLead = {
      id: `lead-${Date.now().toString().slice(-4)}`,
      ...bookingData,
      status: 'new'
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const handleAddLead = (leadData) => {
    const newLead = {
      id: `lead-${Date.now().toString().slice(-4)}`,
      ...leadData,
      status: 'new'
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const handleUpdateLeadStatus = (leadId, newStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const handleHeroSearch = (filters) => {
    setSearchFilters({
      purpose: filters.purpose,
      location: filters.location,
      propertyType: filters.propertyType,
      bedrooms: 'all',
      furnishing: 'all',
    });
    setCurrentView('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchArea = (areaId) => {
    setSearchFilters({
      purpose: 'all',
      location: areaId,
      propertyType: 'all',
      bedrooms: 'all',
      furnishing: 'all',
    });
    setCurrentView('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-sidra-pearl text-sidra-charcoal antialiased">
      
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        currentView={currentView}
        setCurrentView={setCurrentView}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenConsultation={() => handleOpenBooking(null)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            t={t}
            properties={properties}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectProperty={setSelectedProperty}
            onBookViewing={handleOpenBooking}
            onNavigate={setCurrentView}
            onSearch={handleHeroSearch}
          />
        )}

        {currentView === 'properties' && (
          <PropertiesView
            lang={lang}
            t={t}
            properties={properties}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectProperty={setSelectedProperty}
            onBookViewing={handleOpenBooking}
            initialFilters={searchFilters}
          />
        )}

        {currentView === 'areas' && (
          <AreasView
            lang={lang}
            t={t}
            onSearchArea={handleSearchArea}
          />
        )}

        {currentView === 'investment' && (
          <InvestmentView
            lang={lang}
            t={t}
            onBookConsultation={() => handleOpenBooking(null)}
          />
        )}

        {currentView === 'services' && (
          <ServicesView
            lang={lang}
            t={t}
            onNavigate={setCurrentView}
            onBookConsultation={() => handleOpenBooking(null)}
          />
        )}

        {currentView === 'list-property' && (
          <ListPropertyView
            lang={lang}
            t={t}
            onAddLead={handleAddLead}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            lang={lang}
            t={t}
            onBookConsultation={() => handleOpenBooking(null)}
          />
        )}

        {currentView === 'admin' && (
          <AdminView
            lang={lang}
            t={t}
            properties={properties}
            leads={leads}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onAddProperty={(newProp) => setProperties(prev => [newProp, ...prev])}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        lang={lang}
        t={t}
        onNavigate={(viewId) => {
          setCurrentView(viewId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modals and Drawers */}
      <PropertyModal
        property={selectedProperty}
        lang={lang}
        t={t}
        isOpen={Boolean(selectedProperty)}
        onClose={() => setSelectedProperty(null)}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onBookViewing={handleOpenBooking}
      />

      <BookingModal
        property={bookingProperty}
        lang={lang}
        t={t}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onBookingSubmitted={handleBookingSubmitted}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        lang={lang}
        t={t}
        favoriteProperties={favoriteProperties}
        onRemoveFavorite={handleToggleFavorite}
        onClearFavorites={() => setFavorites([])}
        onSelectProperty={setSelectedProperty}
      />

    </div>
  );
}
