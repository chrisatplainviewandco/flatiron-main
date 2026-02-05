/**
 * Typography Utilities Test Page
 * Verifies all semantic and size-based typography classes work correctly
 */

export default function TypographyTestPage() {
  return (
    <div className="min-h-screen bg-neutral-gray-100 py-20 px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <p className="text-body-md text-neutral-gray-600 mb-4">Semantic Classes:</p>
          <h1 className="text-display-xl text-neutral-black mb-4">Display XL - 72px/700</h1>
          <h2 className="text-display-lg text-neutral-black mb-4">Display LG - 60px/700</h2>
          <h3 className="text-display-md text-neutral-black mb-4">Display MD - 48px/600</h3>
          <h4 className="text-heading-lg text-neutral-black mb-4">Heading LG - 32px/600</h4>
          <h5 className="text-heading-md text-neutral-black mb-4">Heading MD - 24px/600</h5>
          <p className="text-body-lg text-neutral-gray-600 mb-4">Body LG - 18px/400</p>
          <p className="text-body-md text-neutral-gray-600 mb-4">Body MD - 16px/400</p>
          <p className="text-eyebrow text-primary-blue mb-4">Eyebrow - 12px/600/uppercase</p>
        </div>

        <div className="pt-12 border-t border-neutral-gray-200">
          <p className="text-body-md text-neutral-gray-600 mb-4">Size-based Aliases:</p>
          <h1 className="text-72 text-primary-blue mb-4">Text-72 (Display XL)</h1>
          <h2 className="text-48 text-primary-blue mb-4">Text-48 (Display MD)</h2>
          <h3 className="text-32 text-primary-blue mb-4">Text-32 (Heading LG)</h3>
          <h4 className="text-24 text-primary-blue mb-4">Text-24 (Heading MD)</h4>
          <p className="text-18 text-neutral-gray-600 mb-4">Text-18 (Body LG)</p>
          <p className="text-16 text-neutral-gray-600 mb-4">Text-16 (Body MD)</p>
        </div>
      </div>
    </div>
  );
}
