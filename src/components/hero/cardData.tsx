import { ReactNode } from "react";

/**
 * Configuration for each card in the spread stack.
 * bg: background color
 * initLeft, initTop: starting position (stacked center)
 * rotate: initial rotation
 * spreadX, spreadY, spreadRotate: final position/rotation in the "spread" state
 */
export interface CardConfig {
  bg: string;
  initLeft: string;
  initTop: string;
  rotate: number;
  w: number;
  h: number;
  z: number;
  spreadX: number;
  spreadY: number;
  spreadRotate: number;
  rotateX?: number;
  content?: ReactNode;
}

export const cards: CardConfig[] = [
  {
    bg: "#612065",
    initLeft: "80px",
    initTop: "0px",
    rotate: -4,
    w: 340,
    h: 260,
    z: 1,
    spreadX: -480,
    spreadY: -300,
    spreadRotate: -12,
    content: (
      <div className="!p-6 text-white">
        <p className="text-lg !mb-6">Generate 30+ leads per month</p>
        <div className="h-2 bg-white/30 rounded-full !mb-3 w-3/4" />
        <div className="h-2 bg-white/20 rounded-full w-1/2" />
      </div>
    ),
  },
  {
    bg: "#E9BF3F",
    initLeft: "320px",
    initTop: "40px",
    rotate: 3,
    w: 260,
    h: 240,
    z: 2,
    spreadX: -660,
    spreadY: -700,
    spreadRotate: 8,
  },
  {
    bg: "#7EC8E3",
    initLeft: "470px",
    initTop: "0px",
    rotate: -2,
    w: 360,
    h: 230,
    z: 3,
    spreadX: -800,
    spreadY: 0,
    spreadRotate: -5,
    content: (
      <div className="flex gap-3 h-full p-4">
        <img
          src="https://images.unsplash.com/photo-1556157382-97eda2d62296"
          className="w-1/2 object-cover rounded-2xl"
          alt=""
        />
        <img
          src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39"
          className="w-1/2 object-cover rounded-2xl"
          alt=""
        />
      </div>
    ),
  },
  {
    bg: "#F0422C",
    initLeft: "700px",
    initTop: "64px",
    rotate: 4,
    w: 300,
    h: 250,
    z: 4,
    spreadX: 660,
    spreadY: -400,
    spreadRotate: 10,
  },
  {
    bg: "#3EC18F",
    initLeft: "800px",
    initTop: "8px",
    rotate: -3,
    w: 300,
    h: 250,
    z: 1,
    spreadX: 500,
    spreadY: -800,
    spreadRotate: -8,
  },
  {
    bg: "#CFA9D6",
    initLeft: "1030px",
    initTop: "64px",
    rotate: 0,
    w: 250,
    h: 240,
    z: 0,
    spreadX: 300,
    spreadY: -40,
    spreadRotate: 6,
    rotateX: 60,
  },
];
