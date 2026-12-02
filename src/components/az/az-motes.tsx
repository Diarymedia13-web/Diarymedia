import { cx } from "@/components/ui";

/**
 * Đốm sáng bay lơ lửng ("đom đóm" màu đồng). Vị trí sinh bằng dãy giả ngẫu nhiên
 * có hạt cố định → máy chủ và trình duyệt cho ra cùng một kết quả (không lệch
 * khi hydrate). Chỉ chạy CSS animation, tắt khi giảm chuyển động.
 */
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const f = (n: number) => n.toFixed(2);

export default function AzMotes({ count = 18, seed = 11, className }: { count?: number; seed?: number; className?: string }) {
  const rnd = seeded(seed);
  const motes = Array.from({ length: count }, () => ({
    x: rnd() * 100,
    y: 10 + rnd() * 85,
    s: 3 + rnd() * 5,
    d: 6 + rnd() * 7,
    delay: -rnd() * 12,
    dx: (rnd() - 0.5) * 70,
    dy: -(25 + rnd() * 70),
  }));
  return (
    <div aria-hidden className={cx("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {motes.map((m, i) => (
        <span
          key={i}
          className="az-mote"
          style={
            {
              "--x": `${f(m.x)}%`,
              "--y": `${f(m.y)}%`,
              "--s": `${f(m.s)}px`,
              "--d": `${f(m.d)}s`,
              "--delay": `${f(m.delay)}s`,
              "--dx": `${f(m.dx)}px`,
              "--dy": `${f(m.dy)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
