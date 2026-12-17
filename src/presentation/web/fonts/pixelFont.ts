import localFont from "next/font/local";

/** Pixelify Sans, under the SIL Open Font License (PixelifySans-OFL.txt beside it). */
export const pixelFont = localFont({
  src: "./PixelifySans.ttf",
  weight: "400 700",
  display: "swap",
  variable: "--font-pixel",
});
