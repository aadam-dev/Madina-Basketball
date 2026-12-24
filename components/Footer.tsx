"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/dictionaries";

const LINKS_COURT: { href: string; key: keyof Messages["footerLinks"] }[] = [
  { href: "/about",        key: "about" },
  { href: "/court",        key: "court" },
  { href: "/journey",      key: "journey" },
  { href: "/training",     key: "training" },
  { href: "/teams",        key: "teams" },
  { href: "/media",        key: "media" },
];

const LINKS_GET_INVOLVED: { href: string; key: keyof Messages["footerLinks"] }[] = [
  { href: "/join",         key: "join" },
  { href: "/register",     key: "register" },
  { href: "/kids",         key: "kids" },
  { href: "/play",         key: "play" },
  { href: "/book",         key: "book" },
  { href: "/partners",     key: "partners" },
  { href: "/support",      key: "support" },
  { href: "/transparency", key: "transparency" },
  { href: "/contact",      key: "contact" },
];

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-[#080808] border-t border-white/8 text-white">

      {/* ── Main grid ── */}
      <div className="container mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-5 w-fit">
              <Image
                src="/images/logo/madina-basketball-logo.png?v=3"
                alt="Madina Basketball"
                width={44}
                height={44}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div className="leading-tight">
                <div className="font-black text-white text-sm uppercase tracking-tight">
                  Madina <span className="text-[#ff6b35]">Basketball</span>
                </div>
                <div className="text-[0.6rem] text-white/30 font-semibold tracking-widest uppercase">
                  Libya Quarters · Accra
                </div>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <Link
                href="https://facebook.com/madinabasketball"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 bg-white/6 border border-white/10 rounded-lg flex items-center justify-center hover:bg-[#1877f2]/20 hover:border-[#1877f2]/40 transition-colors"
              >
                <Facebook size={15} className="text-white/60" />
              </Link>
              <Link
                href="https://instagram.com/madinabasketball"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-white/6 border border-white/10 rounded-lg flex items-center justify-center hover:bg-[#e1306c]/20 hover:border-[#e1306c]/40 transition-colors"
              >
                <Instagram size={15} className="text-white/60" />
              </Link>
              <Link
                href="https://wa.me/233559602056"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 bg-white/6 border border-white/10 rounded-lg flex items-center justify-center hover:bg-[#25d366]/20 hover:border-[#25d366]/40 transition-colors"
              >
                <MessageCircle size={15} className="text-white/60" />
              </Link>
            </div>
          </div>

          {/* Court */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-5">{t.footer.sectionCourt}</h4>
            <ul className="space-y-2.5">
              {LINKS_COURT.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={true}
                    className="text-white/40 text-sm hover:text-white transition-colors"
                  >
                    {t.footerLinks[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-5">{t.footer.sectionInvolved}</h4>
            <ul className="space-y-2.5">
              {LINKS_GET_INVOLVED.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={true}
                    className="text-white/40 text-sm hover:text-white transition-colors"
                  >
                    {t.footerLinks[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-5">{t.footer.sectionFind}</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#ff6b35] flex-shrink-0 mt-0.5" />
                <span className="text-white/40 leading-snug">
                  Libya Quarters, Madina<br />Accra, Ghana
                </span>
              </li>
              <li>
                <Link
                  href="https://wa.me/233559602056"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/40 hover:text-[#25d366] transition-colors group"
                >
                  <MessageCircle size={15} className="text-[#25d366] flex-shrink-0" />
                  <span>{t.footer.whatsappUs}</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:themadinacourt@gmail.com"
                  className="flex items-center gap-3 text-white/40 hover:text-[#ff6b35] transition-colors group"
                >
                  <Mail size={15} className="text-[#ff6b35] flex-shrink-0" />
                  <span className="text-xs">themadinacourt@gmail.com</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/register"
              className="mt-6 flex items-center justify-center gap-2 w-full py-3 bg-[#ff6b35] text-white text-xs font-bold rounded-xl hover:bg-[#e55a2b] transition-colors uppercase tracking-wider"
            >
              {t.footer.registerToPlay}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/6">
        <div className="container mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-4 text-white/25 text-xs">
            <Link href="/privacy" className="hover:text-white/50 transition-colors">{t.footer.privacy}</Link>
            <Link href="/terms"   className="hover:text-white/50 transition-colors">{t.footer.terms}</Link>
            <span>
              by{" "}
              <a
                href="https://aadambuilds.dev"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="text-[#ff6b35]/70 hover:text-[#ff6b35] transition-colors font-semibold underline-offset-4 hover:underline"
              >
                aadam
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
