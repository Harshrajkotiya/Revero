/*
  Journey waypoints – each point has:
    text  : label pill text
    bg    : pill colour
    color : text colour
    cx/cy : node position in the SVG coordinate space (viewBox 0 0 1400 840)
    labelOffset: where to place the pill relative to the node {dx, dy}
*/
export const journeyWaypoints = [
  {
    text: "CUSTOMER JOURNEY",
    bg: "#612065",
    color: "#fff",
    cx: 190,
    cy: 195,
    labelOffset: { dx: -20, dy: -18 },
    delay: 0,
  },
  {
    text: "BUYING",
    bg: "#E9BF3F",
    color: "#1a1a1a",
    cx: 820,
    cy: 130,
    labelOffset: { dx: -40, dy: -28 },
    delay: 0.07,
  },
  {
    text: "PARTNERS",
    bg: "#3EC18F",
    color: "#fff",
    cx: 1150,
    cy: 290,
    labelOffset: { dx: 10, dy: -18 },
    delay: 0.14,
  },
  {
    text: "CHANNELS",
    bg: "#F0422C",
    color: "#fff",
    cx: 1190,
    cy: 610,
    labelOffset: { dx: 10, dy: 10 },
    delay: 0.21,
  },
  {
    text: "PRIMARY MARKETS",
    bg: "#F0422C",
    color: "#fff",
    cx: 760,
    cy: 760,
    labelOffset: { dx: -60, dy: 12 },
    delay: 0.28,
  },
  {
    text: "PRODUCTS",
    bg: "#E9BF3F",
    color: "#1a1a1a",
    cx: 300,
    cy: 730,
    labelOffset: { dx: -32, dy: 12 },
    delay: 0.35,
  },
  {
    text: "EXECUTION",
    bg: "#3EC18F",
    color: "#fff",
    cx: 200,
    cy: 490,
    labelOffset: { dx: -90, dy: 20 },
    delay: 0.42,
  },
];

/* derive CSS % positions from cx/cy for label pill placement */
export const floatingLabels = journeyWaypoints.map((wp) => ({
  text: wp.text,
  bg: wp.bg,
  color: wp.color,
  // convert SVG coords (1400×840) to viewport %
  top: `${((wp.cy + wp.labelOffset.dy) / 840) * 100}%`,
  left: `${((wp.cx + wp.labelOffset.dx) / 1400) * 100}%`,
  delay: wp.delay,
}));
