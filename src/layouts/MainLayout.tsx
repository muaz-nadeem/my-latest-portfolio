import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import RevealTextEffect from "@/shared/effects/RevealTextEffect";
import SmoothScrollEffect from "@/shared/effects/SmoothScrollEffect";
import BackToTop from "@/shared/elements/BackToTop";
import Footer5 from "@/shared/footer/Footer5";
import Header5 from "@/shared/header/Header5";
import PortfolioSideBar from "@/shared/sidebar/PortfolioSideBar";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMenu]);

  // In-page links: <a href="#projects" data-scroll-to="">
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-scroll-to]");
      const target = anchor && document.getElementById(anchor.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      // ScrollSmoother owns the scroll position, so native anchor jumps don't work while it runs.
      void import("gsap/ScrollSmoother").then(({ default: ScrollSmoother }) => {
        const smoother = ScrollSmoother.get();
        if (smoother) smoother.scrollTo(target, true, "top 20px");
        else target.scrollIntoView({ behavior: "smooth" });
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [closeMenu]);

  // Show the floating MENU button once the page is scrolled
  useEffect(() => {
    const el = document.getElementById("header-sticky");
    if (!el) return;
    const onScroll = () => el.classList.toggle("header-sticky", window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="px-blur-bottom" />
      <SmoothScrollEffect />
      <RevealTextEffect />
      <Header5 onOpenMenu={openMenu} />
      <PortfolioSideBar open={menuOpen} onClose={closeMenu} />

      <div id="smooth-wrapper">
        <div id="smooth-content" className="z-index-3">
          <main className="bg-neutral-0">
            <Outlet />
          </main>
          <Footer5 />
        </div>
      </div>

      <BackToTop />
    </>
  );
}
