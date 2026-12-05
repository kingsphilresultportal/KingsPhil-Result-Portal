import { useState } from 'react';
import { AnimatedCounter } from './components/AnimatedCounter';
import {
  BannerGarland,
  ChristmasTree,
  HeroLights,
  LogoLights,
  LogoSantaCap,
  SantaHat,
} from './components/FestiveDecorations';
import { ResultModal, TourModal } from './components/Modals';
import { ResilientImage } from './components/ResilientImage';
import { SnowCanvas } from './components/SnowCanvas';
import {
  ACADEMIC_DIVISIONS,
  DivisionKey,
  PARENT_EMAIL_FORM_URL,
  SCHOOL_IMAGES,
  TRUST_COUNTERS,
} from './data/schoolData';
import { useChristmasCarol } from './hooks/useChristmasCarol';

export default function App() {
  const [activeDivision, setActiveDivision] = useState<DivisionKey>('nursery');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);

  const { isPlaying, toggleCarol } = useChristmasCarol();

  const currentDivision =
    ACADEMIC_DIVISIONS.find((d) => d.id === activeDivision) ?? ACADEMIC_DIVISIONS[0];

  return (
    <>
      <SnowCanvas />

      <div className="min-h-screen flex flex-col bg-light-background text-light-on-background font-body">
        {/* Christmas & Closing Notice Top Banner with Shiny Green Garland */}
        <div className="relative bg-light-primary text-light-on-primary py-2.5 sm:py-3 px-4 sm:px-8 border-b-2 border-gold overflow-hidden">
          <BannerGarland />

          {/* Mobile compact strip matching mobile Stitch export */}
          <div className="flex sm:hidden items-center justify-between gap-2 relative z-10">
            <span className="font-label text-label-sm text-gold-bright whitespace-nowrap truncate">
              Merry Christmas • Closes 11 Dec
            </span>
            <button
              type="button"
              onClick={toggleCarol}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-bright text-light-on-tertiary-container font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer hover:bg-gold-tint transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {isPlaying ? 'volume_up' : 'music_note'}
              </span>
              <span>{isPlaying ? 'Pause Carol' : 'Play Full Carol'}</span>
            </button>
          </div>

          {/* Desktop/tablet full banner matching desktop Stitch export */}
          <div className="hidden sm:flex max-w-7xl mx-auto flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-bright text-light-on-tertiary-container font-label text-label-sm shadow-sm whitespace-nowrap">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  park
                </span>
                <span>Merry Christmas</span>
              </span>
              <span className="font-body text-body-md">
                School closes <strong>11 December 2026</strong> • Results sent via{' '}
                <span className="font-mono text-mono-md text-gold-bright">
                  result@kingsphil.com
                </span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleCarol}
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm hover:bg-gold-tint transition-colors border border-gold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {isPlaying ? 'volume_up' : 'music_note'}
                </span>
                <span>{isPlaying ? 'Pause Carol' : 'Play Full Carol'}</span>
              </button>
              <a
                href="#parent-email"
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-bright text-light-on-tertiary-container font-label text-label-sm hover:bg-gold-tint transition-colors whitespace-nowrap shrink-0"
              >
                <span>Parent Email Form</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sticky Main Header */}
        <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
            <a href="#top" className="relative flex items-center gap-2.5 sm:gap-3 group pt-1 min-w-0">
              <LogoLights />
              <span className="relative shrink-0 inline-block group-hover:scale-105 transition-transform mt-1">
                <ResilientImage
                  src={SCHOOL_IMAGES.crest}
                  alt="Kingsphil International School Crest"
                  isCrest
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-gold shadow-sm"
                />
                <LogoSantaCap className="absolute -top-[42%] -left-[9%] w-[118%] h-auto z-10" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface leading-tight truncate">
                  Kingsphil International
                </span>
                <span className="font-label text-label-sm text-light-primary tracking-wider uppercase truncate">
                  Paradise Estate, Rumuowha
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
              <a
                href="#academics"
                className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                Academics
              </a>
              <a
                href="#kingscbt"
                className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                KingsCBT
              </a>
              <a
                href="#parent-email"
                className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                Results &amp; Closing
              </a>
              <a
                href="#campus-life"
                className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                Campus Life
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setResultModalOpen(true)}
                className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Check Results</span>
              </button>
              <button
                type="button"
                onClick={() => setTourModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors shadow-sm border border-gold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-body-md text-gold-bright xmas-bulb"
                  aria-hidden="true"
                >
                  park
                </span>
                <span className="font-label text-label-lg">Book Campus Tour</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-light-outline-variant text-light-on-surface shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-3 sm:gap-4">
              <a
                href="#academics"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-light-on-surface py-1 hover:text-light-primary transition-colors"
              >
                Academics &amp; Thursdays
              </a>
              <a
                href="#kingscbt"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-light-on-surface py-1 hover:text-light-primary transition-colors"
              >
                KingsCBT System
              </a>
              <a
                href="#parent-email"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-light-on-surface py-1 hover:text-light-primary transition-colors"
              >
                Results &amp; Closing
              </a>
              <a
                href="#campus-life"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-light-on-surface py-1 hover:text-light-primary transition-colors"
              >
                Campus Life
              </a>
              <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant md:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResultModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-full border border-light-outline-variant font-label text-label-lg text-light-on-surface cursor-pointer"
                >
                  Check Results
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTourModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-full bg-light-primary font-label text-label-lg text-light-on-primary border border-gold cursor-pointer"
                >
                  Book Campus Tour
                </button>
              </div>
            </div>
          )}
        </header>

        <main id="top" className="flex-1">
          {/* Editorial Hero */}
          <section className="relative overflow-hidden py-8 sm:py-12 lg:py-20 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-gold-tint border border-gold w-fit">
                  <span
                    className="material-symbols-outlined text-light-tertiary text-title-md sm:hidden xmas-bulb"
                    aria-hidden="true"
                  >
                    park
                  </span>
                  <span
                    className="material-symbols-outlined text-light-tertiary text-title-md hidden sm:inline-block"
                    aria-hidden="true"
                  >
                    celebration
                  </span>
                  <span className="font-label text-label-sm text-light-on-tertiary-container uppercase tracking-wider sm:hidden">
                    Christmas Season • Nursery – SS 3
                  </span>
                  <span className="font-label text-label-sm text-light-on-tertiary-container uppercase tracking-wider hidden sm:inline">
                    Season&apos;s Greetings • Nursery to SS 3
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                  Shaping{' '}
                  <span className="relative inline-block text-light-primary italic underline decoration-gold decoration-2 lg:decoration-4 underline-offset-4 lg:underline-offset-8">
                    <SantaHat />
                    Royal Scholars
                  </span>{' '}
                  from Nursery to Secondary.
                </h1>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty sm:hidden">
                  Practical Thursday computer training from Primary 1 to SS 3, KingsCBT assessment
                  practice, and dedicated WAEC preparation.
                </p>
                <p className="hidden sm:block font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  At Kingsphil International School (Paradise Estate, Rumuowha), we combine Nursery,
                  Primary, and Secondary academics with practical Thursday computer training and our
                  KingsCBT assessment platform.
                </p>

                {/* Mobile Hero CTAs matching mobile Stitch design */}
                <div className="flex sm:hidden flex-col gap-3">
                  <a
                    href={PARENT_EMAIL_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary shadow-md font-label text-label-lg border border-gold"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-gold-bright xmas-bulb"
                      aria-hidden="true"
                    >
                      redeem
                    </span>
                    <span>Submit Parent Email (Google Form)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResultModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-secondary text-light-on-secondary shadow-sm font-label text-label-lg cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      school
                    </span>
                    <span>Preview Result Checker</span>
                  </button>
                </div>

                {/* Desktop Hero CTAs matching desktop Stitch design */}
                <div className="hidden sm:flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setTourModalOpen(true)}
                    className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors shadow-md font-label text-label-lg border border-gold cursor-pointer"
                  >
                    <span
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold-bright text-light-on-tertiary-container"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-label-sm">redeem</span>
                    </span>
                    <span>Apply for Admission</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                  <a
                    href="#parent-email"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity shadow-sm font-label text-label-lg"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      mail
                    </span>
                    <span>Submit Parent Email for Results</span>
                  </a>
                </div>

                {/* Animated Trust Counters */}
                <div className="hidden sm:grid grid-cols-3 gap-6 pt-6 border-t border-light-outline-variant">
                  {TRUST_COUNTERS.map((counter) => (
                    <div key={counter.label}>
                      <AnimatedCounter
                        value={counter.value}
                        suffix={counter.suffix}
                        className={`font-headline text-headline-lg ${counter.colorClass} tabular-nums`}
                      />
                      <div className="font-body text-body-md text-light-on-surface-variant">
                        {counter.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-xl overflow-hidden border-2 border-gold shadow-lg lg:shadow-xl bg-light-surface-container-lowest">
                  <HeroLights />

                  {/* Festive Corner Ribbon (desktop) */}
                  <div className="hidden sm:inline-flex absolute top-6 right-4 z-10 items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary text-light-on-primary border border-gold shadow-md font-label text-label-sm">
                    <span
                      className="material-symbols-outlined text-body-md text-gold-bright xmas-bulb"
                      aria-hidden="true"
                    >
                      park
                    </span>
                    <span>Christmas Season</span>
                  </div>

                  <ResilientImage
                    src={SCHOOL_IMAGES.campusHero}
                    alt="Kingsphil International School Main Campus"
                    fallbackLabel="Kingsphil International School — Main Campus"
                    fallbackIcon="apartment"
                    className="w-full h-56 sm:h-[420px] lg:h-[500px] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-dark-background/95 via-dark-background/55 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-end justify-between gap-3 sm:gap-4">
                    <div className="text-light-on-primary">
                      <span className="font-label text-label-sm text-gold-bright uppercase tracking-wider sm:hidden">
                        Christmas Term
                      </span>
                      <span className="hidden sm:inline font-label text-label-sm text-gold-bright uppercase tracking-wider">
                        KIS Main Campus • Christmas Term
                      </span>
                      <p className="font-headline text-title-lg sm:hidden">
                        Closes 11 December 2026
                      </p>
                      <p className="hidden sm:block font-headline text-headline-md">
                        School Closes 11 December 2026
                      </p>
                    </div>
                    <span className="relative shrink-0 inline-block">
                      <ResilientImage
                        src={SCHOOL_IMAGES.crest}
                        alt="KIS Crest"
                        isCrest
                        className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-gold shadow-lg object-cover"
                      />
                      <LogoSantaCap className="absolute -top-[42%] -left-[9%] w-[118%] h-auto z-10" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Academic Divisions Interactive Tabs */}
          <section
            id="academics"
            className="py-10 sm:py-16 px-4 sm:px-8 bg-light-surface-container-low border-y border-light-outline-variant"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-5 sm:gap-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
                <div className="flex flex-col gap-1 sm:gap-2">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider sm:hidden">
                    Thursday ICT &amp; Computer Training
                  </span>
                  <span className="hidden sm:inline font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Nursery • Primary • Secondary (WAEC)
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-light-on-surface sm:hidden">
                    Primary 1 to SS 3
                  </h2>
                  <h2 className="hidden sm:block font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    Every Thursday: Practical Computer &amp; CBT Training
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Academic Divisions"
                  className="grid grid-cols-3 sm:inline-flex sm:flex-wrap gap-1.5 sm:gap-2 p-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant sm:w-fit"
                >
                  {ACADEMIC_DIVISIONS.map((division) => {
                    const isSelected = division.id === activeDivision;
                    return (
                      <button
                        key={division.id}
                        type="button"
                        role="tab"
                        id={`tab-${division.id}`}
                        aria-selected={isSelected}
                        aria-controls={`tab-panel-${division.id}`}
                        onClick={() => setActiveDivision(division.id)}
                        className={`py-2 sm:px-5 rounded-full font-label text-label-sm sm:text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary'
                            : 'text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {division.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Division Panel */}
              <div
                key={currentDivision.id}
                id={`tab-panel-${currentDivision.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${currentDivision.id}`}
                className="tab-fade-in grid grid-cols-1 lg:grid-cols-12 sm:gap-8 items-center bg-light-surface-container-lowest rounded-xl border border-light-outline-variant overflow-hidden sm:p-6 lg:p-8 shadow-sm"
              >
                <div className="lg:col-span-6">
                  <ResilientImage
                    src={currentDivision.image}
                    alt={currentDivision.imageAlt}
                    fallbackLabel={currentDivision.titleDesktop}
                    fallbackIcon="menu_book"
                    className="w-full h-48 sm:h-80 object-cover sm:rounded-lg"
                  />
                </div>
                <div className="lg:col-span-6 p-5 sm:p-0 flex flex-col gap-2 sm:gap-5">
                  <span className="font-mono text-mono-md text-light-secondary sm:hidden">
                    {currentDivision.kickerMobile}
                  </span>
                  <span className="hidden sm:inline font-mono text-mono-md text-light-secondary">
                    {currentDivision.kickerDesktop}
                  </span>

                  <h3 className="font-headline text-title-lg text-light-on-surface sm:hidden">
                    {currentDivision.titleMobile}
                  </h3>
                  <h3 className="hidden sm:block font-headline text-headline-md text-light-on-surface">
                    {currentDivision.titleDesktop}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant sm:hidden">
                    {currentDivision.descriptionMobile}
                  </p>
                  <p className="hidden sm:block font-body text-body-lg text-light-on-surface-variant">
                    {currentDivision.descriptionDesktop}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2 sm:pt-0 font-body text-body-md text-light-on-surface">
                    {currentDivision.features.map((feat) => (
                      <li key={feat.label} className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                          aria-hidden="true"
                        >
                          {feat.icon}
                        </span>
                        <span>{feat.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Real KingsCBT Platform Showcase */}
          <section id="kingscbt" className="py-10 sm:py-16 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-5 sm:gap-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
                <div className="flex flex-col gap-1 sm:gap-2">
                  <span className="font-mono text-mono-md text-light-primary uppercase">
                    KingsCBT • Elite System
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-light-on-surface sm:hidden">
                    Our CBT Exam Platform
                  </h2>
                  <h2 className="hidden sm:block font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    Our In-House Computer-Based Testing &amp; Thursday ICT Lab
                  </h2>
                </div>
                <span className="hidden sm:inline-flex px-4 py-2 rounded-full bg-gold-tint border border-gold font-label text-label-sm text-light-on-tertiary-container w-fit whitespace-nowrap">
                  Primary 1 – SS 3 • Every Thursday
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
                <article className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm flex flex-col">
                  <ResilientImage
                    src={SCHOOL_IMAGES.cbtLogin}
                    alt="KingsCBT Student Login Portal"
                    fallbackLabel="KingsCBT Student Exam Portal"
                    fallbackIcon="laptop_chromebook"
                    className="w-full h-48 sm:h-72 object-cover object-top border-b border-light-outline-variant"
                  />
                  <div className="p-4 sm:p-6 flex flex-col gap-1 sm:gap-2">
                    <h3 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface">
                      <span className="sm:hidden">Student CBT Login</span>
                      <span className="hidden sm:inline">Student CBT Exam Portal</span>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant sm:hidden">
                      Timed exams &amp; instant results via Exam Number (e.g.{' '}
                      <span className="font-mono text-mono-md text-light-primary">
                        KIS/2026/046
                      </span>
                      ).
                    </p>
                    <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant">
                      Students sign in with their Exam Number (e.g.{' '}
                      <span className="font-mono text-mono-md text-light-primary">
                        KIS/2026/046
                      </span>
                      ) for timed exams, instant grading, and mobile-friendly practice.
                    </p>
                  </div>
                </article>

                <article className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm flex flex-col">
                  <div className="relative w-full h-48 sm:h-72 border-b border-light-outline-variant overflow-hidden">
                    <ResilientImage
                      src={SCHOOL_IMAGES.cbtDashboard}
                      alt="KingsCBT Analytics Dashboard"
                      fallbackLabel="KingsCBT Analytics Dashboard"
                      fallbackIcon="monitoring"
                      className="w-full h-full object-cover object-top"
                    />
                    {/* Privacy blur over student activity column */}
                    <div className="absolute inset-y-0 right-0 w-1/4 backdrop-blur-md bg-dark-background/35 flex items-center justify-center p-1 sm:p-2">
                      <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-dark-background/80 text-light-on-primary font-label text-label-sm border border-gold text-center leading-tight">
                        <span className="sm:hidden">Privacy</span>
                        <span className="hidden sm:inline">Privacy Protected</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 flex flex-col gap-1 sm:gap-2">
                    <h3 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface">
                      <span className="sm:hidden">Live Exam Analytics</span>
                      <span className="hidden sm:inline">Live Academic Tracking</span>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant sm:hidden">
                      153 students, 183 subjects, and 7,951+ questions tracked live.
                    </p>
                    <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant">
                      7,951+ curated questions across 183 subjects give teachers real-time pass-rate
                      analytics before WAEC and termly exams.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Closing Date & Parent Email Form Section */}
          <section
            id="parent-email"
            className="py-10 sm:py-14 px-4 sm:px-8 bg-light-surface-container-low border-t sm:border-y border-light-outline-variant"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7 rounded-xl bg-light-primary text-light-on-primary p-6 sm:p-8 lg:p-10 flex flex-col gap-4 border-2 border-gold shadow-lg relative overflow-hidden">
                <div className="flex items-start justify-between gap-3 sm:gap-4">
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <span className="font-label text-label-sm text-gold-bright uppercase sm:hidden">
                      End of Term Notice
                    </span>
                    <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-bright text-light-on-tertiary-container font-label text-label-sm w-fit">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        event
                      </span>
                      <span>End of Term Notice • Christmas</span>
                    </div>
                    <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg">
                      <span className="sm:hidden">School Closes 11 December 2026</span>
                      <span className="hidden sm:inline">School Closes on 11 December 2026</span>
                    </h2>
                  </div>
                  <ChristmasTree />
                </div>

                <p className="font-body text-body-md sm:text-body-lg text-light-on-primary-container">
                  <span className="sm:hidden">
                    Results will be emailed via{' '}
                    <span className="font-mono text-mono-md text-gold-bright">
                      result@kingsphil.com
                    </span>{' '}
                    to parents who have provided their email.
                  </span>
                  <span className="hidden sm:inline">
                    First Term results will be sent directly from{' '}
                    <span className="font-mono text-mono-md text-gold-bright">
                      result@kingsphil.com
                    </span>{' '}
                    to parents who have provided their email address.
                  </span>
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1 sm:pt-2">
                  <a
                    href={PARENT_EMAIL_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-bright text-light-on-tertiary-container font-label text-label-lg hover:bg-gold-tint transition-colors shadow-md"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary xmas-bulb"
                      aria-hidden="true"
                    >
                      redeem
                    </span>
                    <span>Open Parent Email Google Form</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResultModalOpen(true)}
                    className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gold text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <span>Preview Result Checker</span>
                  </button>
                </div>
              </div>

              <div
                id="campus-life"
                className="lg:col-span-5 rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
              >
                <ResilientImage
                  src={SCHOOL_IMAGES.campusLife}
                  alt="Kingsphil Campus Life"
                  fallbackLabel="Merry Christmas from KIS"
                  fallbackIcon="celebration"
                  className="w-full h-48 sm:h-56 object-cover"
                />
                <div className="p-5 sm:p-6 flex flex-col gap-2">
                  <a
                    href="mailto:info@kingsphil.com"
                    className="font-mono text-mono-md text-light-secondary hover:underline w-fit"
                  >
                    info@kingsphil.com
                  </a>
                  <h3 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface">
                    Merry Christmas from KIS
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Wishing all Kingsphil families a joyful holiday season. Resumption dates and
                    updates will be shared via kingsphil.com.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-light-primary text-light-on-primary py-8 sm:py-10 px-4 sm:px-8 border-t-4 border-gold">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-start md:items-center">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="relative shrink-0 inline-block">
                <ResilientImage
                  src={SCHOOL_IMAGES.crest}
                  alt="KIS Crest"
                  isCrest
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 border-gold object-cover"
                />
                <LogoSantaCap className="absolute -top-[42%] -left-[9%] w-[118%] h-auto z-10" />
              </span>
              <div>
                <div className="font-headline text-title-md sm:text-title-lg">
                  Kingsphil International School
                </div>
                <div className="font-label text-label-sm text-gold-bright">
                  Paradise Estate, Rumuowha • kingsphil.com
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 font-body text-body-md">
              <a href="mailto:info@kingsphil.com" className="hover:text-gold-bright transition-colors w-fit">
                Inquiries: info@kingsphil.com
              </a>
              <a href="mailto:result@kingsphil.com" className="hover:text-gold-bright transition-colors w-fit">
                Results: result@kingsphil.com
              </a>
            </div>

            <div className="md:text-right font-label text-label-sm text-light-on-primary-container">
              © 2026 Kingsphil International School. Merry Christmas!
            </div>
          </div>
        </footer>
      </div>

      <ResultModal isOpen={resultModalOpen} onClose={() => setResultModalOpen(false)} />
      <TourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </>
  );
}
