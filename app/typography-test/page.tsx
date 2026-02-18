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
          <h1 className="text-display-3xl text-neutral-black mb-4">Display 3XL - 96px/500 Manrope</h1>
          <h2 className="text-display-2xl text-neutral-black mb-4">Display 2XL - 80px/400 Manrope</h2>
          <h3 className="text-display-lg text-neutral-black mb-4">Display LG - 48px/500 Manrope</h3>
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
          <p className="text-body-md text-neutral-gray-600 mb-4">New Display Scale (Figma-aligned):</p>
          <h1 className="text-display-3xl text-primary-blue mb-4">Display 3XL - 96px Manrope</h1>
          <h2 className="text-display-2xl text-primary-blue mb-4">Display 2XL - 80px Manrope</h2>
          <h3 className="text-display-xl text-primary-blue mb-4">Display XL - 64px Manrope</h3>
          <h4 className="text-display-lg text-primary-blue mb-4">Display LG - 48px Manrope</h4>
          <h5 className="text-display-md text-primary-blue mb-4">Display MD - 32px Manrope</h5>
        </div>
      </div>
    </div>
  );
}
