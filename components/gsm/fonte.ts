import localFont from "next/font/local";

/** Google Sans (OFL, Google Fonts), servida pelo próprio site. */
export const googleSans = localFont({
  src: "../../app/fonts/GoogleSans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--gsm-font",
  display: "swap",
  fallback: ["Roboto", "Arial", "sans-serif"],
});
