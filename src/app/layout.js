import "./globals.css";

export default async function RootLayout({ children }) {
  let seo = await fetch(
    `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22portfolio%22%5D%5B0%5D%7B%0A++siteTitle%2C%0A++++siteDescription%2CsiteKeywords%0A%7D`
  );

  seo = await seo.json();

  seo = seo.result;

  console.log(seo);

  return (
    <html lang="en">
      <head>
        <title>{seo.siteTitle}</title>
        <meta name="description" content={seo.siteDescription} />
        <meta name="keywords" content={seo.siteKeywords} />
      </head>
      <body>{children}</body>
    </html>
  );
}
