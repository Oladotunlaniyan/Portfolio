import aiesecIcon from "@/assets/logos/aiesec-icon.png";
import gdgIcon from "@/assets/logos/gdg-icon.svg";
import openDesignersLogo from "@/assets/logos/open-designers-logo.png";
import hieliteLogo from "@/assets/logos/hielite-logo.png";
import ninefiveapLogo from "@/assets/logos/ninefiveap-logo.jpg";
import logosOrgIcon from "@/assets/logos/logos-org.svg";
import weekendsofaiIcon from "@/assets/logos/weekendsofai.svg";

interface MarqueeItem {
  id: string;
  label: string;
  descriptor: string;
  logo?: string;
  logoClass?: string;
  hideText?: boolean;
  wordmarkClass?: string;
}

const ITEMS: MarqueeItem[] = [
  {
    id: "weekendsofai",
    label: "Weekends of AI",
    descriptor: "Programme Lead",
    logo: weekendsofaiIcon.src,
    logoClass: "w-6 h-6 rounded-[4px] object-contain dark:invert",
    wordmarkClass: "font-display font-semibold text-[22px] tracking-[-0.025em]",
  },
  {
    id: "aiesec",
    label: "AIESEC",
    descriptor: "Frontend Engineering",
    logo: aiesecIcon.src,
    logoClass: "w-6 h-6 rounded-[4px] object-cover grayscale contrast-125",
    wordmarkClass: "font-display font-bold text-[22px] tracking-[0.06em]",
  },
  {
    id: "hielite",
    label: "HieLite Technologies",
    descriptor: "Frontend Development",
    logo: hieliteLogo.src,
    logoClass: "h-8 w-auto object-contain grayscale contrast-125 dark:brightness-125",
    hideText: true,
  },
  {
    id: "gdgoc",
    label: "GDG On Campus",
    descriptor: "Developer Community",
    logo: gdgIcon.src,
    logoClass: "h-5 w-auto object-contain grayscale contrast-125",
    wordmarkClass: "font-display font-semibold text-[21px] tracking-[-0.02em]",
  },
  {
    id: "open-designers",
    label: "Open Designers",
    descriptor: "Design & Frontend",
    logo: openDesignersLogo.src,
    logoClass: "h-6 w-auto object-contain invert dark:invert-0",
    hideText: true,
  },
  {
    id: "logos",
    label: "Logos",
    descriptor: "Education & Ecosystem",
    logo: logosOrgIcon.src,
    logoClass: "w-6 h-6 object-contain dark:invert",
    wordmarkClass: "font-display font-semibold text-[22px] tracking-[0.01em]",
  },
  {
    id: "ninefiveap",
    label: "95AP",
    descriptor: "Web Engineering",
    logo: ninefiveapLogo.src,
    logoClass: "h-10 w-auto object-contain mix-blend-multiply dark:invert dark:mix-blend-screen",
    hideText: true,
  },
];

function MarqueeTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center py-6 sm:py-7"
    >
      {ITEMS.map((item) => (
        <li
          key={`${item.id}-${ariaHidden ? "dup" : "main"}`}
          className="flex items-center shrink-0"
        >
          <div className="inline-flex items-center gap-3.5 text-neutral-900 dark:text-[#f5f0eb]">
            <span className="inline-flex items-center gap-2.5 opacity-90">
              {item.logo && (
                <img
                  src={item.logo}
                  alt={ariaHidden ? "" : item.label}
                  className={item.logoClass}
                />
              )}
              {!item.hideText && (
                <span className={`leading-none whitespace-nowrap ${item.wordmarkClass ?? "font-display font-semibold text-[21px]"}`}>
                  {item.label}
                </span>
              )}
            </span>

            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 dark:text-[#f5f0eb]/50 whitespace-nowrap">
              {item.descriptor}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="mx-10 sm:mx-14 w-2 h-2 rotate-45 rounded-[1px] bg-[#e54d1d] dark:bg-[#ff5c28] shrink-0"
          />
        </li>
      ))}
    </ul>
  );
}

export default function BuiltWithStrip() {
  return (
    <section
      aria-label="Organizations and communities worked with"
      className="marquee-wrapper overflow-hidden bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] border-y border-neutral-200/90 dark:border-white/12 transition-colors"
    >
      <div className="flex w-max animate-marquee-ticker">
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
      </div>
    </section>
  );
}
