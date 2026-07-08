import { buildJsonLd } from "@/lib/seo";

export function JsonLd() {
  const data = buildJsonLd();

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger -- static, server-generated structured data, no user input
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
