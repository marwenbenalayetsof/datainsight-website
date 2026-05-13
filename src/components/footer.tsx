"use client";

import { useLanguage } from "@/components/language-provider";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const { t } = useLanguage();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="DataInsight Logo"
                className="h-8 w-8 rounded-lg object-contain"
              />
              <span className="text-lg font-bold tracking-tight">
                Data<span className="text-cyan-500">Insight</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {[
                { label: t.nav.home, href: "#home" },
                { label: t.nav.services, href: "#services" },
                { label: t.nav.about, href: "#about" },
                { label: t.nav.contact, href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t.footer.contactInfo}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>contact@datainsight.com</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} DataInsight. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <button className="hover:text-foreground transition-colors">
              {t.footer.privacy}
            </button>
            <button className="hover:text-foreground transition-colors">
              {t.footer.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
