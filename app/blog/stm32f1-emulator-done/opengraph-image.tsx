import { OG_SIZE, OG_CONTENT_TYPE, postOgImage } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return postOgImage("stm32f1-emulator-done");
}
