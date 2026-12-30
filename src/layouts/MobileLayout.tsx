import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Flame } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/company';
import { HOME_CONTENT } from '../data/homeContent';
import { SCOPE_OF_BUSINESS } from '../data/scopeOfBusiness';
import { INDOBOILER_CERTIFICATIONS } from '../data/certifications';
import {
  AUTHORIZED_AGENTS,
  FEATURED_PRODUCT,
  WTP_ITEMS,
} from '../data/partnersAndWtp';
import {
  DIRECT_CONTACTS,
  OFFICE_LOCATIONS,
} from '../data/clientsAndContacts';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { StatsGrid } from '../components/StatsGrid';
import { ExecutiveNote } from '../components/ExecutiveNote';
import { VisionMission } from '../components/VisionMission';
import { CertificationsStrip } from '../components/CertificationsStrip';
import { ServicesAccordion } from '../components/ServicesAccordion';
import { ProjectsCarousel } from '../components/ProjectsCarousel';
import { ExecutiveTeam } from '../components/ExecutiveTeam';
import { LocationsAccordion } from '../components/LocationsAccordion';
import { TentangSubNav } from '../components/TentangSubNav';
import { ManufactureBoilerView } from '../components/ManufactureBoilerView';
import { BoilerInstallationView } from '../components/BoilerInstallationView';
import { ServiceRepairBoilerView } from '../components/ServiceRepairBoilerView';
import { RentalBoilerView } from '../components/RentalBoilerView';
import { OtherServicesView } from '../components/OtherServicesView';
import { EnergySavingView } from '../components/EnergySavingView';
import { ReverseOsmosisView } from '../components/ReverseOsmosisView';
import { RfqModal } from '../components/RfqModal';
import { SideDrawer } from '../components/SideDrawer';
import { ClientsSection } from '../components/ClientsSection';
import { Footer } from '../components/Footer';

export interface MobileLayoutProps {
  children?: ReactNode;
}

export function MobileLayout({ children }: MobileLayoutProps) {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/'
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isRfqOpen, setIsRfqOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRfq = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setIsRfqOpen(true);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/tentang/sepatah-kata':
        return (
          <>
            <TentangSubNav currentPath={currentPath} onNavigate={navigate} />
            <ExecutiveNote note={COMPANY_PROFILE.executiveNote} />
          </>
        );
      case '/tentang/visi-misi':
        return (
          <>
            <TentangSubNav currentPath={currentPath} onNavigate={navigate} />
            <VisionMission data={COMPANY_PROFILE.visionMission} />
          </>
        );
      case '/tentang/eksekutif':
        return (
          <>
            <TentangSubNav currentPath={currentPath} onNavigate={navigate} />
            <ExecutiveTeam executives={COMPANY_PROFILE.executives} />
          </>
        );
      case '/tentang/sertifikasi':
        return (
          <>
            <TentangSubNav currentPath={currentPath} onNavigate={navigate} />
            <CertificationsStrip certifications={INDOBOILER_CERTIFICATIONS} />
          </>
        );
      case '/layanan/manufacture-boiler':
        return (
          <ManufactureBoilerView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/layanan/pemasangan-boiler':
        return (
          <BoilerInstallationView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/layanan/service-repair-boiler':
        return (
          <ServiceRepairBoilerView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/layanan/rental-boiler':
        return (
          <RentalBoilerView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/layanan/layanan-lainnya':
        return (
          <OtherServicesView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/keseriusan-kami':
      case '/layanan/energy-saving':
        return (
          <EnergySavingView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/reverse-osmosis':
      case '/layanan/reverse-osmosis':
        return (
          <ReverseOsmosisView
            onNavigate={navigate}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
          />
        );
      case '/layanan':
        return (
          <ServicesAccordion
            scopes={SCOPE_OF_BUSINESS}
            wtpItems={WTP_ITEMS}
            agents={AUTHORIZED_AGENTS}
            featuredProduct={FEATURED_PRODUCT}
            onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
            onOpenManufacture={() => navigate('/layanan/manufacture-boiler')}
          />
        );
      case '/proyek':
        return <ProjectsCarousel projects={PROJECTS} />;
      case '/pelanggan':
        return (
          <div className="py-4 space-y-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 hover:text-safety-600 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Overview</span>
            </button>
            <ClientsSection
              onNavigate={navigate}
              onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
            />
          </div>
        );
      case '/lokasi':
        return (
          <LocationsAccordion
            offices={OFFICE_LOCATIONS}
            directContacts={DIRECT_CONTACTS}
            onRequestRfq={() => openRfq()}
          />
        );
      case '/':
      default:
        return (
          <>
            <div className="pt-4 flex justify-center">
              <span className="inline-flex items-center rounded-full bg-[var(--orange-50)] border border-[var(--orange)]/25 px-3.5 py-1 text-[11px] font-bold text-[var(--orange-600)] tracking-wide">
                About Us
              </span>
            </div>

            <StatsGrid metrics={HOME_CONTENT.kpis} />

            <section className="py-4 border-t border-[var(--border)]">
              <div className="rounded-lg bg-[var(--navy)] border border-[var(--navy-700)] text-white p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[var(--orange)] min-w-0">
                    <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider truncate">
                      {HOME_CONTENT.biomassHighlight.title}
                    </span>
                  </div>
                  {HOME_CONTENT.biomassHighlight.needsVerification && (
                    <span className="shrink-0 rounded bg-[var(--warning)]/15 border border-[var(--warning)]/45 px-1.5 py-0.5 text-[8.5px] font-bold text-[#FCD34D] whitespace-nowrap">
                      [VERIFY 2026]
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#CBD5E1]">
                  {HOME_CONTENT.biomassHighlight.description}
                </p>
              </div>
            </section>

            <ClientsSection
              onNavigate={navigate}
              onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
            />

            <section className="py-4 border-t border-slate-border space-y-2">
              <h2 className="text-base font-bold text-navy-900">
                Explore PT. Indoboiler
              </h2>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/layanan')}
                  className="rounded-lg bg-white border border-slate-border p-3 flex items-center justify-between text-left hover:border-navy-800 transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      Scope of Business &amp; WTP
                    </p>
                    <p className="text-xs text-slate-muted">
                      7 industrial scopes, WTP &amp; Samsolution SE Series
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-safety-500 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/tentang/sertifikasi')}
                  className="rounded-lg bg-white border border-slate-border p-3 flex items-center justify-between text-left hover:border-navy-800 transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      Certifications &amp; Compliance
                    </p>
                    <p className="text-xs text-slate-muted">
                      PJK3 Disnaker, ASME S/U/R &amp; ISO (LRQA/UKAS)
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-safety-500 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/lokasi')}
                  className="rounded-lg bg-white border border-slate-border p-3 flex items-center justify-between text-left hover:border-navy-800 transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      Offices &amp; Direct Contacts
                    </p>
                    <p className="text-xs text-slate-muted">
                      Bekasi Head Office, Delta Mas Workshop &amp; Sales
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-safety-500 shrink-0" />
                </button>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-dvh bg-slate-surface text-navy-900 flex flex-col">
      <Header
        onRfqClick={() => openRfq()}
        onMenuClick={() => setIsDrawerOpen(true)}
      />

      {currentPath === '/' && (
        <Hero
          onRfqClick={() => openRfq()}
          onServicesClick={() => navigate('/layanan')}
        />
      )}

      <main className="w-full max-w-[390px] mx-auto px-4 pb-10 flex-1">
        {renderPage()}
        {children}
      </main>

      <Footer onNavigate={navigate} />

      <SideDrawer
        isOpen={isDrawerOpen}
        currentPath={currentPath}
        services={SERVICES}
        onClose={() => setIsDrawerOpen(false)}
        onNavigate={navigate}
        onRequestRfq={(serviceTitle) => openRfq(serviceTitle)}
      />

      <RfqModal
        isOpen={isRfqOpen}
        initialService={selectedService}
        services={SERVICES}
        onClose={() => setIsRfqOpen(false)}
      />
    </div>
  );
}
