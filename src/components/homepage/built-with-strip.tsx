import aiesecIcon from "@/assets/logos/aiesec-icon.png";
import gdgIcon from "@/assets/logos/gdg-icon.svg";
import openDesignersLogo from "@/assets/logos/open-designers-logo.png";
import hieliteLogo from "@/assets/logos/hielite-logo.png";
import ninefiveapLogo from "@/assets/logos/ninefiveap-logo.jpg";
import logosOrgIcon from "@/assets/logos/logos-org.svg";
import weekendsofaiIcon from "@/assets/logos/weekendsofai.svg";

export default function BuiltWithStrip() {
  return (
    <section
      aria-label="Organizations and communities worked with"
      className="px-6 py-10 sm:py-12 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] border-t border-neutral-200/70 dark:border-white/[0.08] transition-colors"
    >
      <div className="max-w-7xl mx-auto">
        <p className="text-xs text-neutral-500 dark:text-[#f5f0eb]/45 mb-6">
          Worked &amp; built with
        </p>

        <ul className="flex flex-wrap items-center gap-x-9 sm:gap-x-12 gap-y-5">
          {/* Weekends of AI */}
          <li className="group inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
            <img
              src={weekendsofaiIcon.src}
              alt="Weekends of AI"
              className="w-5 h-5 rounded-[4px] object-contain dark:invert transition-all duration-300"
            />
            <span className="font-display font-semibold text-[16px] tracking-[-0.02em] leading-none text-neutral-800 dark:text-[#f5f0eb]">
              Weekends of AI
            </span>
          </li>

          {/* AIESEC in Nigeria */}
          <li className="group inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
            <img
              src={aiesecIcon.src}
              alt="AIESEC"
              className="w-5 h-5 rounded-[4px] object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <span className="font-display font-bold text-[17px] tracking-[0.06em] leading-none text-neutral-800 dark:text-[#f5f0eb]">
              AIESEC
            </span>
          </li>

          {/* HieLite Technologies */}
          <li className="group inline-flex items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
            <img
              src={hieliteLogo.src}
              alt="HieLite Technologies"
              className="h-7 w-auto object-contain grayscale contrast-125 dark:brightness-125 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-300"
            />
          </li>

          {/* GDG On Campus / Google Developer Groups */}
          <li className="group inline-flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
            <img
              src={gdgIcon.src}
              alt="Google Developer Groups"
              className="h-4 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <span className="font-display font-medium text-[16px] tracking-[-0.01em] leading-none text-neutral-800 dark:text-[#f5f0eb]">
              GDG On Campus
            </span>
          </li>

          {/* Open Designers */}
          <li className="group inline-flex items-center opacity-65 hover:opacity-100 transition-opacity duration-300">
            <img
              src={openDesignersLogo.src}
              alt="Open Designers"
              className="h-5 w-auto object-contain invert dark:invert-0 transition-all duration-300"
            />
          </li>

          {/* Logos */}
          <li className="group inline-flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity duration-300">
            <img
              src={logosOrgIcon.src}
              alt="Logos"
              className="w-5 h-5 object-contain dark:invert transition-all duration-300"
            />
            <span className="font-display font-medium text-[17px] tracking-[0.01em] leading-none text-neutral-800 dark:text-[#f5f0eb]">
              Logos
            </span>
          </li>

          {/* 95AP */}
          <li className="group inline-flex items-center opacity-65 hover:opacity-100 transition-opacity duration-300">
            <img
              src={ninefiveapLogo.src}
              alt="95AP"
              className="h-9 w-auto object-contain mix-blend-multiply dark:invert dark:mix-blend-screen transition-all duration-300"
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
