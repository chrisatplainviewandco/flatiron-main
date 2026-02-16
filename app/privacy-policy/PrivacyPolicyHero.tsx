export default function PrivacyPolicyHero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background - dark gradient placeholder for office photo */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-gray-600/80 via-neutral-black/60 to-neutral-black/90" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center py-28 md:py-36 lg:py-44">
        <h1 className="text-display-xl font-light text-white">
          Privacy Policy
        </h1>
      </div>
    </section>
  );
}
