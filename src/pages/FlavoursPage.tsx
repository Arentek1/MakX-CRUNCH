import { useEffect, useState } from 'react';
import { ArrowRight, Eye, X } from 'lucide-react';
import { FLAVOURS, type FlavourId } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

interface FlavoursPageProps {
  selectedFlavour: FlavourId;
  onSelectFlavour: (flavourId: FlavourId) => void;
  onInquire: () => void;
}

type ServingMode = 'both' | '28g' | '100g';

export function FlavoursPage({
  selectedFlavour,
  onSelectFlavour,
  onInquire,
}: FlavoursPageProps) {
  const [servingMode, setServingMode] = useState<ServingMode>('both');
  const [showSpecSheet, setShowSpecSheet] = useState(false);

  const active = FLAVOURS.find((f) => f.id === selectedFlavour) || FLAVOURS[0];

  useEffect(() => {
    if (!showSpecSheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSpecSheet(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSpecSheet]);

  return (
    <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
      {/* Header & Flavour Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#26262E] pb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#F6C90E]">
            Flavours & Nutrition Specifications
          </p>
          <h1
            className="font-display font-extrabold text-[#F5F5F2] tracking-tight leading-[0.95]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Roasted. Never Fried.
          </h1>
          <p className="text-sm sm:text-base text-[#A8A8B3]">
            Full ingredients and nutritional values directly from the MakX CRUNCH product specification catalog.
          </p>
        </div>

        {/* Interactive flavour selector */}
        <div
          className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#141418] border border-[#26262E] rounded-xl self-start lg:self-auto"
          role="tablist"
          aria-label="Select flavour"
        >
          {FLAVOURS.map((flavour) => {
            const isActive = flavour.id === active.id;
            return (
              <button
                key={flavour.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectFlavour(flavour.id)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#0B0B0D]'
                    : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
                }`}
                style={
                  isActive ? { backgroundColor: flavour.accentHex } : undefined
                }
              >
                {flavour.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Flavour Showcase Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="rounded-2xl overflow-hidden border border-[#26262E] bg-[#141418]">
            <SmartImage
              src={active.showcaseImage}
              alt={`${active.name} front and back packaging`}
              loading="eager"
              containerClassName="aspect-[16/11] w-full bg-[#0B0B0D]"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl overflow-hidden border border-[#26262E] bg-[#141418]">
              <SmartImage
                src={active.bowlImage}
                alt={`${active.name} roasted makhana bowl`}
                containerClassName="aspect-[4/3] w-full bg-[#0B0B0D]"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="rounded-2xl border border-[#26262E] bg-[#141418] p-5 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-xs text-[#A8A8B3]">Official Sheet</span>
                <p className="font-display text-xl font-bold text-[#F5F5F2] leading-tight">
                  {active.name} Spec Poster
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSpecSheet(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer"
                style={{ color: active.accentHex }}
              >
                <Eye className="w-4 h-4" />
                View Full Poster
              </button>
            </div>
          </div>
        </div>

        {/* Details & Ingredients */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="space-y-3">
            <p className="text-xs text-[#A8A8B3]">
              {active.subtitle} · {active.spiceLevel} · {active.flavourProfile}
            </p>
            <h2
              className="font-display font-extrabold tracking-tight leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)',
                color: active.accentHex,
              }}
            >
              {active.name}
            </h2>
            <p className="text-base text-[#F5F5F2]/90 leading-relaxed max-w-xl">
              {active.description}
            </p>
          </div>

          {/* Key Per-Serving Quick Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-[#26262E] divide-x divide-[#26262E]">
            <div className="py-4 pr-3">
              <div className="text-xs text-[#A8A8B3]">Per 28 g</div>
              <div className="font-display text-2xl font-bold text-[#F5F5F2] tabular-nums">
                {active.energyHighlight28g}
              </div>
            </div>
            <div className="py-4 px-3">
              <div className="text-xs text-[#A8A8B3]">Protein / 100 g</div>
              <div className="font-display text-2xl font-bold text-[#F5F5F2] tabular-nums">
                {active.proteinHighlight100g}
              </div>
            </div>
            <div className="py-4 px-3">
              <div className="text-xs text-[#A8A8B3]">Added Sugar</div>
              <div className="font-display text-2xl font-bold text-[#F5F5F2] tabular-nums">
                {active.addedSugar}
              </div>
            </div>
            <div className="py-4 pl-3">
              <div className="text-xs text-[#A8A8B3]">Trans Fat</div>
              <div className="font-display text-2xl font-bold text-[#F5F5F2] tabular-nums">
                {active.transFat}
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="bg-[#141418] border border-[#26262E] rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-xl font-bold text-[#F5F5F2] tracking-tight">
              Ingredients
            </h3>
            <p className="text-sm text-[#A8A8B3] leading-relaxed">
              {active.ingredients}
            </p>
            <p className="text-xs text-[#A8A8B3]/80 pt-2 border-t border-[#26262E]">
              Allergen & Label Note: {active.allergenNote}
            </p>
          </div>

          {/* Nutritional Information Table */}
          <div className="bg-[#141418] border border-[#26262E] rounded-2xl overflow-hidden">
            <div className="p-5 sm:px-6 border-b border-[#26262E] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F2] tracking-tight">
                  Nutritional Information
                </h3>
                <p className="text-xs text-[#A8A8B3]">
                  Serving Size: {active.servingSize} · Serving Per Pack: {active.servingsPerPack}
                </p>
              </div>

              <div className="inline-flex p-1 bg-[#0B0B0D] border border-[#26262E] rounded-lg">
                {(
                  [
                    { id: 'both', label: 'Both' },
                    { id: '28g', label: 'Per 28 g' },
                    { id: '100g', label: 'Per 100 g' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setServingMode(mode.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      servingMode === mode.id
                        ? 'bg-[#26262E] text-[#F5F5F2]'
                        : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#26262E] text-xs text-[#A8A8B3] bg-[#0B0B0D]/40">
                    <th className="text-left font-medium py-3 px-6">Nutrient</th>
                    {(servingMode === 'both' || servingMode === '100g') && (
                      <th className="text-right font-medium py-3 px-4 whitespace-nowrap">
                        Per 100 g
                      </th>
                    )}
                    {(servingMode === 'both' || servingMode === '28g') && (
                      <th className="text-right font-medium py-3 px-6 whitespace-nowrap">
                        Per 28 g
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26262E]">
                  {active.nutritionRows.map((row) => (
                    <tr
                      key={row.label}
                      className="hover:bg-[#1C1C22]/60 transition-colors"
                    >
                      <td
                        className={`py-2.5 px-6 ${
                          row.indent ? 'pl-10 text-[#A8A8B3]' : 'text-[#F5F5F2]'
                        }`}
                      >
                        {row.label}
                      </td>
                      {(servingMode === 'both' || servingMode === '100g') && (
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#F5F5F2]/90">
                          {row.per100g}
                        </td>
                      )}
                      {(servingMode === 'both' || servingMode === '28g') && (
                        <td className="py-2.5 px-6 text-right font-mono tabular-nums text-[#F5F5F2]">
                          {row.per28g}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Across All 3 Flavours */}
      <section className="space-y-6 pt-4 border-t border-[#26262E]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F5F2] tracking-tight">
              Compare All Three Flavours
            </h2>
            <p className="text-sm text-[#A8A8B3]">
              Snapshot per 28 g serving (protein shown per 100 g for clear comparison).
            </p>
          </div>
          <button
            type="button"
            onClick={onInquire}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6C90E] hover:text-[#FFDA3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ask About Wholesale Packs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#141418] border border-[#26262E] rounded-2xl overflow-x-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="border-b border-[#26262E] text-xs text-[#A8A8B3] bg-[#0B0B0D]/40">
                <th className="text-left font-medium py-3.5 px-6">Attribute</th>
                {FLAVOURS.map((f) => (
                  <th
                    key={f.id}
                    className="text-left font-semibold py-3.5 px-6"
                    style={{ color: f.accentHex }}
                  >
                    {f.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#26262E]">
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Profile</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 text-[#F5F5F2]">
                    {f.subtitle}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Spice Level</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 text-[#F5F5F2]">
                    {f.spiceLevel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Energy (Per 28 g)</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 font-mono tabular-nums text-[#F5F5F2]">
                    {f.energyHighlight28g}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Protein (Per 100 g)</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 font-mono tabular-nums text-[#F5F5F2]">
                    {f.proteinHighlight100g}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Added Sugar</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 font-mono tabular-nums text-[#49B63E]">
                    {f.addedSugar}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Trans Fat</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 font-mono tabular-nums text-[#49B63E]">
                    {f.transFat}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-6 text-[#A8A8B3]">Cholesterol</td>
                {FLAVOURS.map((f) => (
                  <td key={f.id} className="py-3 px-6 font-mono tabular-nums text-[#49B63E]">
                    {f.cholesterol}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Catalog Spec Sheet Lightbox */}
      {showSpecSheet && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0B0D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} official specification poster`}
          onClick={() => setShowSpecSheet(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-display text-2xl font-bold text-[#F5F5F2]">
                {active.name} — Catalog Specification
              </span>
              <button
                type="button"
                onClick={() => setShowSpecSheet(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#141418] border border-[#26262E] text-[#F5F5F2] hover:border-[#F6C90E] transition-colors cursor-pointer"
                aria-label="Close specification poster"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#26262E] bg-[#141418] max-h-[80vh] overflow-y-auto">
              <img
                src={active.specSheetImage}
                alt={`${active.name} official catalog page`}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
