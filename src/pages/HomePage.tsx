import { ArrowRight, Check, X } from 'lucide-react';
import {
  ANYTIME_MOMENTS,
  DIFFERENCE_POINTS,
  FLAVOURS,
  type FlavourId,
} from '../data/catalog';
import { InquiryForm } from '../components/InquiryForm';
import type { PageRoute } from '../components/Navbar';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectFlavour: (flavourId: FlavourId) => void;
  onInquirySuccess: (msg: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectFlavour,
  onInquirySuccess,
}: HomePageProps) {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial headline column */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#F6C90E] uppercase">
              Flavoured Roasted Makhana · Product of India
            </p>

            <h1
              className="font-display font-extrabold text-[#F5F5F2] leading-[0.94] tracking-tight"
              style={{
                fontSize: 'clamp(3rem, 6vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              No Guilt.
              <br />
              <span className="text-[#F6C90E]">All Power.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#A8A8B3] leading-relaxed max-w-xl">
              Goodbye to ordinary fried snacks. MakX CRUNCH brings light, airy roasted lotus seeds tossed in bold Indian-inspired spice blends — crafted for gym bags, desk drawers, game nights, and every hangout in between.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('flavours')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Flavours
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F5F2] border border-[#26262E] hover:border-[#F6C90E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                See Story Gallery
              </button>
            </div>
          </div>

          {/* Right hero artwork */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#26262E] bg-[#141418]">
              <SmartImage
                src="/assets/catalog/hero_cover.jpg"
                alt="MakX CRUNCH mascot hero with Hot Shot, Creamy Storm, and Cheese Blast roasted makhana packs"
                loading="eager"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip directly below hero split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#26262E] divide-y lg:divide-y-0 lg:divide-x divide-[#26262E]">
          {[
            { value: '3 Flavours', label: 'Hot Shot, Creamy Storm & Cheese Blast' },
            { value: '0 g Trans Fat', label: 'Roasted in rice bran oil, never deep-fried' },
            { value: '0 g Added Sugar', label: 'Clean crunch per 28 g serving' },
            { value: '0 mg Cholesterol', label: 'Light energy for every moment' },
          ].map((stat) => (
            <div key={stat.value} className="py-5 px-4 sm:px-6 flex flex-col gap-1">
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F2] tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[#A8A8B3]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* OUR CRUNCH FLAVOURS PREVIEW */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2
              className="font-display font-bold text-[#F5F5F2] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Our Crunch Flavours
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8B3] max-w-xl">
              Three fearless seasoning profiles on light, crisp roasted makhana. Select a pack to view full ingredients and nutrition specs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('flavours')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6C90E] hover:text-[#FFDA3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Compare All Nutrition Specs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FLAVOURS.map((flavour) => (
            <button
              key={flavour.id}
              type="button"
              onClick={() => onSelectFlavour(flavour.id)}
              className="group text-left bg-[#141418] border border-[#26262E] hover:border-[#F6C90E]/60 rounded-2xl overflow-hidden transition-colors flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full bg-[#0B0B0D] overflow-hidden">
                <SmartImage
                  src={flavour.packImage}
                  alt={`MakX CRUNCH ${flavour.name} roasted makhana pack`}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    style={{ color: flavour.accentHex }}
                  >
                    {flavour.name}
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-[#A8A8B3]">
                    {flavour.energyHighlight28g}
                  </span>
                </div>
                <p className="text-xs text-[#A8A8B3]">
                  {flavour.subtitle} · {flavour.flavourProfile}
                </p>
                <p className="text-sm text-[#F5F5F2]/85 leading-relaxed mt-1">
                  {flavour.tagline}
                </p>
                <div className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6C90E] group-hover:translate-x-0.5 transition-transform">
                  View Ingredients & Nutrition
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* WHY MakX IS DIFFERENT */}
      <section className="border-t border-[#26262E] bg-[#141418]/45">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-12 space-y-2">
            <h2
              className="font-display font-bold text-[#F5F5F2] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Why MakX Is Different
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8B3]">
              Real roasted lotus seeds, layered spices, and a hero brand identity built to replace ordinary deep-fried snacks.
            </p>
          </div>

          <div className="space-y-6">
            {DIFFERENCE_POINTS.map((point) => (
              <div
                key={point.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#141418] border border-[#26262E] rounded-2xl p-5 sm:p-6"
              >
                <div className="lg:col-span-4">
                  <SmartImage
                    src={point.image}
                    alt={point.title}
                    containerClassName="aspect-[16/10] w-full rounded-xl bg-[#0B0B0D]"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="lg:col-span-4 space-y-2 lg:px-2">
                  <span
                    className="text-xs font-mono font-semibold tabular-nums"
                    style={{ color: point.accent }}
                  >
                    {point.number}. MakX CRUNCH
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F2] tracking-tight">
                    {point.title}
                  </h3>
                  <div className="flex items-start gap-2.5 pt-1">
                    <Check className="w-4 h-4 text-[#49B63E] shrink-0 mt-1" />
                    <p className="text-sm text-[#F5F5F2]/90 leading-relaxed">
                      {point.makxDetail}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#26262E] pt-4 lg:pt-0 lg:pl-6 space-y-2">
                  <span className="text-xs font-medium text-[#A8A8B3]">
                    Ordinary Snacks
                  </span>
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-[#E03A2D] shrink-0 mt-1" />
                    <p className="text-sm text-[#A8A8B3] leading-relaxed">
                      {point.ordinaryDetail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANYTIME. ANYWHERE. */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2
              className="font-display font-bold text-[#F5F5F2] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Anytime. Anywhere.
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8B3]">
              Fuel for every moment — light, crunchy, powerful.
            </p>
          </div>
          <span className="text-xs text-[#A8A8B3]">
            5 everyday moments · Zero mess crunch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ANYTIME_MOMENTS.map((moment) => (
            <article
              key={moment.title}
              className={`bg-[#141418] border border-[#26262E] rounded-2xl overflow-hidden ${
                moment.wide ? 'md:col-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden bg-[#0B0B0D] ${
                  moment.wide ? 'aspect-[21/7] min-h-[200px]' : 'aspect-[16/8]'
                }`}
              >
                <SmartImage
                  src={moment.image}
                  alt={`${moment.title} with MakX CRUNCH`}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3
                  className="font-display text-2xl font-bold tracking-tight"
                  style={{ color: moment.accent }}
                >
                  {moment.title}
                </h3>
                <p className="text-sm text-[#A8A8B3]">{moment.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* THE ORIGIN STORY TEASER */}
      <section className="border-t border-[#26262E] bg-[#141418]/45">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="relative rounded-2xl overflow-hidden border border-[#26262E] bg-[#0B0B0D]">
            <div className="aspect-[16/9] sm:aspect-[21/10] w-full">
              <SmartImage
                src="/assets/catalog/origin_art.jpg"
                alt="MakX standing above the Junk Food Empire in The Origin Story artwork"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/95 via-[#0B0B0D]/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#F6C90E]">
                  47-Page Full Comic · Origin Story & Zombites Arc
                </p>
                <h2
                  className="font-display font-extrabold text-[#F5F5F2] tracking-tight leading-none"
                  style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
                >
                  The Origin Story
                </h2>
                <p className="text-sm sm:text-base text-[#F5F5F2]/85 leading-relaxed">
                  Read the complete story from top to bottom — from Moksh’s peaceful days and the Additive Foods outbreak to the ancient roasted makhana awakening.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
              >
                Open Story Gallery
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHOLESALE & FEEDBACK INQUIRY SECTION */}
      <section
        id="inquire"
        className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 sm:py-24 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#F6C90E]">
              Wholesale & Feedback
            </p>
            <h2
              className="font-display font-extrabold text-[#F5F5F2] tracking-tight leading-[0.98]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.25rem)', textWrap: 'balance' }}
            >
              Stock MakX CRUNCH or share your crunch story
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8B3] leading-relaxed">
              This website is a brand showcase — not an online store. Reach out if you run a retail store, gym, café, or distribution network, or simply want to share feedback on our flavours.
            </p>

            <div className="pt-4 border-t border-[#26262E] space-y-3 text-sm text-[#A8A8B3]">
              <div className="flex items-center justify-between gap-4">
                <span>Product Line</span>
                <span className="text-[#F5F5F2]">Flavoured Roasted Makhana</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Available Variants</span>
                <span className="text-[#F5F5F2]">Hot Shot · Creamy Storm · Cheese Blast</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Origin</span>
                <span className="text-[#F5F5F2]">Product of India</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm onSuccess={onInquirySuccess} />
          </div>
        </div>
      </section>
    </div>
  );
}
