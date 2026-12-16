import Link from 'next/link';
import { Github, Linkedin, Twitter, Youtube, Mail, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-white/10 bg-neutral-950 text-neutral-300 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand & Narrative */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block group">
              <span className="text-2xl font-light text-white tracking-tight group-hover:text-neutral-200 transition-colors">
                {PROFILE.name}
              </span>
            </Link>
            <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-md">
              Developer Advocate and Software Engineer with over 4 years at the intersection of code and community. Building tools people love, then teaching them why.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-neutral-500 font-mono">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>Open to Global Remote &amp; Speaking</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/engineering" className="hover:text-white transition-colors">
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link href="/engineering/civic-tech" className="hover:text-white transition-colors flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Civic Tech</span>
                </Link>
              </li>
              <li>
                <Link href="/devrel" className="hover:text-white transition-colors">
                  DevRel &amp; Advocacy
                </Link>
              </li>
              <li>
                <Link href="/communities" className="hover:text-white transition-colors">
                  Community Leadership
                </Link>
              </li>
              <li>
                <Link href="/writing" className="hover:text-white transition-colors">
                  Writing &amp; Talks
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Journey
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Connect &amp; Follow
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Twitter className="w-4 h-4" />
                    <span>Twitter / X (@devdotun)</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Youtube className="w-4 h-4" />
                    <span>YouTube (@laniyanabdulqawi)</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.hashnode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">H</span>
                    <span>Hashnode (devdotun.hashnode.dev)</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.email}
                  className="flex items-center justify-between text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4" />
                    <span>{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-light">
          <p>&copy; {currentYear} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-neutral-400 transition-colors">
              Background
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/writing" className="hover:text-neutral-400 transition-colors">
              Newsletter
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="hover:text-neutral-400 transition-colors">
              Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
