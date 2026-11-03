// Deterministic character art keeps the pond lightweight and sharp at any scale.
const fish = Array.from({ length: 17 }, (_, row) =>
  Array.from({ length: 35 }, (_, column) => {
    const progress = (column - 7) / 24;
    const spine = 8 + 2.8 * Math.sin(progress * Math.PI * 1.6);
    const distance = Math.abs(row - spine);
    const body =
      progress > 0 &&
      progress < 1 &&
      distance < Math.sin(progress * Math.PI) ** 0.65 * 4.2;
    const tail =
      column > 1 &&
      column < 9 &&
      Math.abs(row - 8) < (9 - column) * 0.65 &&
      Math.abs(row - 8) > (7 - column) * 0.24;
    const fin =
      column > 14 && column < 22 && distance < 6 - Math.abs(column - 18) * 0.8;
    if (!body && !tail && !fin) return null;
    const seed = (row * 29 + column * 17) % 19;
    const orange =
      body &&
      seed % 5 !== 0 &&
      (((column - 13) / 4) ** 2 + ((row - spine) / 3) ** 2 < 1 ||
        ((column - 25) / 4) ** 2 + ((row - spine + 1) / 2.5) ** 2 < 1);
    return {
      char: column === 29 && row === 7 ? "o" : ".:%SX8"[seed % 6],
      shade: orange ? "orange" : seed % 3 === 0 ? "faint" : "grey",
    };
  }),
);

export function PondArt() {
  return (
    <div className="pond-art" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <div className={`ascii-fish fish-${index}`} key={index}>
          {fish.flatMap((row, y) =>
            row.map((cell, x) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: Coordinates identify immutable character cells.
                key={`${x}-${y}`}
                className={cell ? `fish-cell ${cell.shade}` : undefined}
              >
                {cell?.char || " "}
              </span>
            )),
          )}
        </div>
      ))}
      <span className="pond-ripple ripple-one" />
      <span className="pond-ripple ripple-two" />
    </div>
  );
}
