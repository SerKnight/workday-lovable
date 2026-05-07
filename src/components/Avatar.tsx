export function Avatar({ seed, name, size = 40 }: { seed: string; name: string; size?: number }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  // deterministic hue from seed
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360;
  const bg = `oklch(0.78 0.09 ${h})`;
  const fg = `oklch(0.22 0.05 ${h})`;
  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold shrink-0"
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </div>
  );
}
