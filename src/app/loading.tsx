import Image from "next/image";
import { COMPANY_INFO } from "@/data/site";

export default function Loading() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#030712] px-4 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-blue-500 border-r-purple-500" />
        <div className="h-14 w-14 overflow-hidden rounded-xl bg-white p-1">
          <Image
            src={COMPANY_INFO.logoPath}
            alt={COMPANY_INFO.name}
            width={56}
            height={56}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <p className="mt-5 text-sm font-semibold tracking-widest text-cyan-300 uppercase">
        {COMPANY_INFO.shortName}
      </p>
      <p className="mt-1 text-xs text-slate-400">Loading experience...</p>
    </div>
  );
}
