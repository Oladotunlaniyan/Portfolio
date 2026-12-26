import { monogram } from "@/lib/monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return monogram(size.width);
}
