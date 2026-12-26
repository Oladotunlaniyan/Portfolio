import { ARTICLES, PROFILE } from "@/lib/data";
import { SITE, absoluteUrl } from "@/lib/site";
import portrait from "@/assets/hero-slides/hero-blockdag-mic.jpg";

const PERSON_ID = `${SITE.url}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;

const profiles = Object.values(PROFILE.socials).filter((url) => url.startsWith("https:"));

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PROFILE.name,
  alternateName: [PROFILE.fullName, PROFILE.alias],
  url: absoluteUrl("/"),
  image: absoluteUrl(portrait.src),
  jobTitle: PROFILE.tagline,
  description: SITE.description,
  homeLocation: { "@type": "Country", name: PROFILE.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ilorin" },
  sameAs: profiles,
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

const breadcrumb = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
  ],
});

export const pageSchema = (
  type: "WebPage" | "CollectionPage" | "ContactPage",
  name: string,
  path: string,
) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": type,
      "@id": `${absoluteUrl(path)}#webpage`,
      url: absoluteUrl(path),
      name,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
    },
    breadcrumb(name, path),
  ],
});

export const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${absoluteUrl("/about")}#webpage`,
      url: absoluteUrl("/about"),
      name: `About ${PROFILE.name}`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: person,
    },
    breadcrumb("About", "/about"),
  ],
};

export const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${absoluteUrl("/blog")}#webpage`,
      url: absoluteUrl("/blog"),
      name: "Blog",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: ARTICLES.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: article.link,
        })),
      },
    },
    breadcrumb("Blog", "/blog"),
  ],
};
