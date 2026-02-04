import AccentPill from "./AccentPill";

export default function EmailSubmissionSection() {
  return (
    <section className="w-full py-20">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid grid-cols-2 gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <div className="mb-10">
              <AccentPill />
            </div>
            <p className="text-xs font-semibold uppercase text-black tracking-wide mb-6">
              CONTACT US
            </p>
            <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] mb-4">
              Let&apos;s <span className="text-[#0066FF]">make it happen.</span>
            </h2>
            <p className="text-base text-[#707070] leading-relaxed">
              Discover how we turn capital raised into real returns.
            </p>
          </div>

          {/* Right - Form Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#E5E5E5] mt-[88px]">
            <form className="space-y-4">
              {/* Name */}
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 border border-[#E5E5E5] rounded-lg text-base placeholder:text-[#999999]"
              />

              {/* Email + Phone Row */}
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-[#E5E5E5] rounded-lg text-base placeholder:text-[#999999]"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 border border-[#E5E5E5] rounded-lg text-base placeholder:text-[#999999]"
                />
              </div>

              {/* Message */}
              <textarea
                placeholder="Enter a message"
                rows={5}
                className="w-full px-4 py-3 border border-[#E5E5E5] rounded-lg text-base placeholder:text-[#999999] resize-y"
              />

              {/* Submit Button */}
              <button
                type="button"
                className="w-full px-8 py-3.5 bg-[#0050E6] text-white text-sm font-bold uppercase rounded-full hover:bg-[#0040B8] transition-colors tracking-wide"
              >
                BOOK A CALL
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
