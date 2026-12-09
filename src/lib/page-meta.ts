export function pageMeta(title: string, description: string) {
  return [
    { title: `${title} | Calicut Intern` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Calicut Intern` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}