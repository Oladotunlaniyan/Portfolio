import JsonLd from "@/components/json-ld";
import { pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

// The page itself is a client component, which cannot export metadata.
export const metadata = pageMetadata({
  title: "Contact & Speaking Enquiries",
  description:
    "Get in touch with Laniyan Abdul-Qawi about developer advocacy roles, conference talks, community workshops, technical writing, or open source work.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={pageSchema("ContactPage", "Contact", "/contact")} />
      {children}
    </>
  );
}
