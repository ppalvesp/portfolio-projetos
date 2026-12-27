import { useEffect, useState } from "react";

export const navigation = [
  { id: "projeto-principal", label: "Destaque" },
  { id: "estudos", label: "Estudos" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("inicio");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = ["inicio", ...navigation.map(item => item.id)];
      const current = sections.findLast(id => document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.35);
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? "sobre" : current ?? "inicio");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return activeSection;
}

export function useAnchorNavigation() {
  useEffect(() => {
    let frame = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const revealTarget = target => {
      if (target instanceof HTMLDetailsElement) target.open = true;
      return target instanceof HTMLDetailsElement ? target.querySelector("summary") : target;
    };
    const navigate = (target, hash) => {
      stop();
      const focusTarget = revealTarget(target);
      const start = window.scrollY;
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const destination = Math.max(0, target.getBoundingClientRect().top + start - padding);
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      focusTarget?.focus({ preventScroll: true });
      if (motion.matches || Math.abs(destination - start) < 1) {
        window.scrollTo({ top: destination, behavior: "instant" });
        return;
      }
      const started = performance.now();
      const step = timestamp => {
        const progress = Math.min((timestamp - started) / 320, 1);
        const eased = 1 - (1 - progress) ** 3;
        window.scrollTo({ top: start + (destination - start) * eased, behavior: "instant" });
        if (progress < 1) frame = requestAnimationFrame(step);
        else frame = 0;
      };
      frame = requestAnimationFrame(step);
    };
    const handleClick = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute("href");
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      navigate(target, hash);
    };
    const handleHistory = () => {
      stop();
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    handleHistory();
    document.addEventListener("click", handleClick);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("popstate", handleHistory);
    motion.addEventListener("change", stop);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("popstate", handleHistory);
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);
}
