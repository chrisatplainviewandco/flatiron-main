import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-white">
      <div className="flex flex-col items-center gap-6">
        <div className="animate-pulse">
          <Image
            src="/logo-icon-black.svg"
            alt="Flatiron"
            width={48}
            height={42}
            priority
          />
        </div>

        <div className="w-32 h-[2px] bg-neutral-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-blue rounded-full"
            style={{ animation: "loader-slide 1.2s ease-in-out infinite" }}
          />
        </div>
      </div>
    </div>
  );
}
