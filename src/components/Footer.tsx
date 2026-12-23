import { Clock, ExternalLink, Facebook, Mail, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onNavigateAdmin: () => void;
}

const GOOGLE_MAPS_URL = 'https://share.google/ATlXjauyqnbZxnGLy';
const FACEBOOK_URL = 'https://www.facebook.com/NorthFloridaLandServices/';
const STREET_ADDRESS = '2826 State Road 13 North';
const CITY_ZIP = 'Saint Johns, FL 32259';
const SERVICE_BASE_TAG = 'St. Johns County · Northeast Florida';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onNavigateAdmin,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const heroCopy = cms.sections.hero;
  const footerCopy = cms.sections.footer;

  const mapLocationQuery = `${STREET_ADDRESS}, ${CITY_ZIP}`;

  return (
    <footer className="wood-grain-band text-[#E9E6DC]/85 border-t-2 border-[var(--cv-accent)]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Business Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              {biz.logoUrl ? (
                <span className="inline-flex items-center justify-center bg-black rounded-lg px-2 py-1.5 shadow-md shrink-0 border border-[var(--cv-accent)]/40">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="h-11 w-auto max-w-[140px] object-contain shrink-0 rounded-sm"
                  />
                </span>
              ) : (
                <BrandMark size="lg" variant="dark" />
              )}
              <span className="font-display text-xl sm:text-2xl text-white leading-tight">
                {biz.businessName}
              </span>
            </div>
            <p className="text-sm text-[#D6D1C3]/90 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
            <p className="text-xs font-semibold text-[var(--cv-accent)]">
              {heroCopy.licensedLabel[language]} · {heroCopy.spanishBadge[language]}
            </p>
          </div>

          {/* Contact & Profiles */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[var(--cv-accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white font-medium">{STREET_ADDRESS}</p>
                  <p className="text-[#D6D1C3]/90">{CITY_ZIP}</p>
                  <p className="text-xs font-mono text-[var(--cv-accent)]/90 mt-0.5">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </li>
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] font-mono tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}
              {biz.email && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[var(--cv-accent)] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                  <span>Facebook · 100% Recommend (6)</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <ShieldCheck
                  className="w-4 h-4 text-[var(--cv-accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs text-[#D6D1C3]/85">
                  Active FL LLC #L25000058557
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Service Areas */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <div className="flex items-start gap-2 text-xs font-mono text-white">
                <Clock className="w-3.5 h-3.5 text-[var(--cv-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{biz.operatingHours[language]}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.serviceAreaTitle}
              </h3>
              <p className="text-sm text-[#D6D1C3]/85 leading-relaxed">
                {biz.serviceArea}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#estimator" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Location Map & Directions Bar */}
        <div className="py-8 border-b border-white/10">
          <div className="rounded-xl overflow-hidden border border-[var(--cv-accent)]/30 bg-[var(--cv-dark-card)]">
            <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {language === 'es'
                      ? `Área Base: ${mapLocationQuery}`
                      : `Service Base: ${mapLocationQuery}`}
                  </p>
                  <p className="text-xs text-[#D6D1C3]/80">
                    {SERVICE_BASE_TAG} · Active FL LLC #L25000058557
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 hover:border-[var(--cv-accent)] text-[#E9E6DC] hover:text-[var(--cv-accent)] px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#111317] px-3.5 py-2 text-xs font-bold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'es' ? 'Ver en Google Maps' : 'Google Business'}</span>
                </a>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#111317] via-[#171A21] to-[#20242D]">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-medium text-[#ECE9DF]">
                  {language === 'es'
                    ? 'Compañía local activa en Florida (#L25000058557), operada en Saint Johns por Jackson Devane y Jeb Ellenberger.'
                    : 'Active local Florida LLC (#L25000058557), operated out of Saint Johns by Jackson Devane & Jeb Ellenberger.'}
                </p>
                <p className="text-xs text-[#D6D1C3]/85">
                  {language === 'es'
                    ? 'Tarifa estándar $150/hr (mínimo 3 hrs) · Radio de 50 millas desde 32259. Llama o escribe al (904) 729-5362 o northflandservices@gmail.com.'
                    : 'Standard rate $150/hr (3-hr minimum) · Travel within 50 miles of 32259. Call/text (904) 729-5362 or email northflandservices@gmail.com.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {biz.serviceCities.slice(0, 6).map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[#111317]/80 border border-[var(--cv-accent)]/35 px-2.5 py-1 text-xs font-medium text-[#ECE9DF]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D6D1C3]/75">
          <p className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </span>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1B1F26] hover:bg-[var(--cv-accent)] border border-[var(--cv-accent)]/60 hover:border-[var(--cv-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--cv-accent)] hover:text-[#111317] shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="text-[var(--cv-accent)] hover:text-white underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              {t.footer.ownerAgendaButton}
            </button>
            <button
              type="button"
              onClick={onOpenContractorTool}
              className="text-[#E9E6DC]/90 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.contractorToolButton}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="text-[#D6D1C3]/75 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Admin CMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
