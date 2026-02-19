/**
 * Typography Utilities Test Page
 * Verifies all semantic and size-based typography classes work correctly
 */

export default function TypographyTestPage() {
  return (
    <div className="min-h-screen bg-neutral-gray-100 py-20 px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <p className="text-body-md text-neutral-gray-600 mb-4">Semantic Display Classes (Manrope):</p>
          <h1 className="text-display-xl text-neutral-black mb-4">Display XL - 96px/500 Manrope</h1>
          <h2 className="text-display-lg text-neutral-black mb-4">Display LG - 80px/400 Manrope</h2>
          <h3 className="text-display-md text-neutral-black mb-4">Display MD - 48px/500 Manrope</h3>
          <h4 className="text-display-sm text-neutral-black mb-4">Display SM - 24px/500 Manrope</h4>
        </div>

        <div className="pt-12 border-t border-neutral-gray-200">
          <p className="text-body-md text-neutral-gray-600 mb-4">Semantic Heading Classes (Manrope xl/lg/md, Inter sm):</p>
          <h4 className="text-heading-xl text-neutral-black mb-4">Heading XL - 48px/500 Manrope</h4>
          <h4 className="text-heading-lg text-neutral-black mb-4">Heading LG - 32px/500 Manrope</h4>
          <h5 className="text-heading-md text-neutral-black mb-4">Heading MD - 24px/500 Manrope</h5>
          <h6 className="text-heading-sm text-neutral-black mb-4">Heading SM - 20px/400 Inter</h6>
        </div>

        <div className="pt-12 border-t border-neutral-gray-200">
          <p className="text-body-md text-neutral-gray-600 mb-4">Semantic Body Classes (Inter):</p>
          <p className="text-body-xl text-neutral-gray-700 mb-4">Body XL - 20px/400 Inter</p>
          <p className="text-body-lg text-neutral-gray-700 mb-4">Body LG - 18px/400 Inter</p>
          <p className="text-body-md text-neutral-gray-700 mb-4">Body MD - 18px/400 Inter</p>
          <p className="text-body-sm text-neutral-gray-700 mb-4">Body SM - 14px/400 Inter</p>
          <p className="text-body-xs text-neutral-gray-700 mb-4">Body XS - 12px/400 Inter</p>
          <p className="text-eyebrow text-primary-blue mb-4">Eyebrow - 14px/500/uppercase Inter</p>
          <p className="text-hero-subtitle text-neutral-gray-700 mb-4">Hero Subtitle - 20px/400 Geist</p>
        </div>

        <div className="pt-12 border-t border-neutral-gray-200">
          <p className="text-body-md text-neutral-gray-600 mb-4">Size-based Aliases:</p>
          <h1 className="text-96 text-primary-blue mb-4">Text-96 (Display XL)</h1>
          <h2 className="text-80 text-primary-blue mb-4">Text-80 (Display LG)</h2>
          <h3 className="text-48 text-primary-blue mb-4">Text-48 (Display MD)</h3>
          <h4 className="text-32 text-primary-blue mb-4">Text-32 (Heading LG)</h4>
          <h5 className="text-24 text-primary-blue mb-4">Text-24 (Heading MD)</h5>
          <p className="text-18 text-neutral-gray-600 mb-4">Text-18 (Body LG)</p>
          <p className="text-16 text-neutral-gray-600 mb-4">Text-16 (Body base)</p>
        </div>
      </div>
    </div>
  );
}
