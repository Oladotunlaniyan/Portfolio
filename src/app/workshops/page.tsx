import { permanentRedirect } from "next/navigation";

export default function WorkshopsRedirectPage() {
  permanentRedirect("/communities#workshops");
}
