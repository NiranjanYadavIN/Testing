import ClientApp from "../components/ClientApp";
import { BASE_URL } from "../i18n/config";

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RevaTools Kit",
    description: "Free online tools for developers, creators, and everyday tasks.",
    url: BASE_URL,
    inLanguage: "en",
  };

  return (
    <>
      <script
        id="json-ld-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <ClientApp initialPath="/" />
    </>
  );
}
