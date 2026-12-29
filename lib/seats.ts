/** Where a seat falls on a half circle: 1 is the full radius to the right (--x) or up (--y). The first seat is on the far left. */
export const seatAt = (index: number, count: number) => {
  const angle = Math.PI * (1 - (index + 0.5) / count);
  // The empty side of the seat, away from its neighbours, for a label
  const side = Math.abs(Math.cos(angle)) < 0.3 ? "top" : Math.cos(angle) < 0 ? "left" : "right";
  const style = { "--x": Math.cos(angle).toFixed(4), "--y": Math.sin(angle).toFixed(4) } as React.CSSProperties;
  return { style, "data-side": side };
};
