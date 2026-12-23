import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";

import stofoLogo from "@/assets/stofo-logo.png.asset.json";
import { STOFO_CONTACT_EMAIL } from "@/lib/contact";
import { products } from "@/lib/site-data";

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Career", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7 lg:px-10 lg:py-16">
        <div className="grid gap-10 border-b border-paper/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_1fr_1.05fr]">
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="STOFO Technologies home"
              className="inline-flex rounded-lg bg-paper px-3.5 py-2 shadow-xs transition-opacity hover:opacity-90"
            >
              <img src={stofoLogo.url} alt="STOFO Technologies" className="h-10 w-auto" />
            </Link>
            <p className="mt-5 text-lg font-semibold tracking-tight">
              Building Technology. Creating Impact.
            </p>
            <p className="mt-3 text-sm leading-6 text-paper/70">
              We bring software, connected devices and product engineering together to solve real
              problems.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-paper/55">Company</h2>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-paper/80 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-paper/55">Products</h2>
            <ul className="mt-4 space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={product.path}
                    className="text-sm text-paper/80 transition-colors hover:text-paper"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-paper/55">
              Start a conversation
            </h2>
            <a
              href={`mailto:${STOFO_CONTACT_EMAIL}`}
              className="mt-4 inline-flex max-w-full items-center gap-2 break-all rounded-lg border border-paper/15 bg-paper/5 px-3.5 py-2.5 text-sm text-paper/90 transition-colors hover:border-paper/30 hover:bg-paper/10 hover:text-paper"
            >
              <Mail size={16} className="shrink-0 text-brand-red" aria-hidden="true" />
              <span>{STOFO_CONTACT_EMAIL}</span>
              <ArrowUpRight size={14} className="shrink-0 opacity-75" aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm leading-6 text-paper/65">
              Have a product idea or engineering challenge? We’d like to hear about it.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} STOFO Technologies. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-paper">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-paper">
              Terms & conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
