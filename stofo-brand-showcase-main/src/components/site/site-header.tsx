import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import stofoLogo from "@/assets/stofo-logo.png.asset.json";
import { products } from "@/lib/site-data";

const mainLinks = [
  { label: "About", to: "/about" },
  { label: "Career", to: "/careers" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-7 lg:px-10">
        <Link
          to="/"
          aria-label="STOFO Technologies home"
          className="shrink-0 transition-opacity hover:opacity-90"
          onClick={() => {
            setProductsOpen(false);
            setMobileOpen(false);
          }}
        >
          <img src={stofoLogo.url} alt="STOFO Technologies" className="h-11 w-auto sm:h-12" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen((open) => !open)}
              className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-blue"
            >
              Products
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${productsOpen ? "rotate-180 text-brand-blue" : ""}`}
              />
            </button>
            {productsOpen && (
              <div className="absolute left-0 top-full z-30 mt-2 w-80 rounded-xl border border-line bg-paper p-2 shadow-xl">
                <Link
                  to="/products"
                  onClick={() => setProductsOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-blue-soft"
                >
                  <span>All products</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <div className="my-1.5 border-t border-line" />
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    to={product.path}
                    onClick={() => setProductsOpen(false)}
                    className="block rounded-lg px-3.5 py-2 transition-colors hover:bg-surface"
                  >
                    <span className="block text-sm font-medium text-ink">{product.name}</span>
                    <span className="block text-xs text-muted-foreground">{product.category}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {mainLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-blue"
              activeProps={{ className: "text-brand-blue" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Button asChild size="default" className="gap-2 rounded-lg shadow-xs">
            <Link to="/contact">
              Contact us <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-lg lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-background px-5 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-2 py-2 text-base font-semibold transition-colors hover:bg-surface"
              activeProps={{ className: "text-brand-blue" }}
            >
              Products
            </Link>
            {products.map((product) => (
              <Link
                key={product.slug}
                to={product.path}
                onClick={() => setMobileOpen(false)}
                className="rounded-md py-1.5 pl-5 pr-2 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-ink"
              >
                {product.name}
              </Link>
            ))}
            {mainLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-2 text-base font-semibold transition-colors hover:bg-surface"
                activeProps={{ className: "text-brand-blue" }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-3 w-full rounded-lg">
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                Contact us
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
