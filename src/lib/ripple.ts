// One document-level listener draws a ripple inside any element with the
// `state` class, starting where the pointer went down.

export function installRipple() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("pointerdown", (e) => {
    if (reduce.matches) return;
    const target = (e.target as Element | null)?.closest<HTMLElement>(".state");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 600);
  });
}
