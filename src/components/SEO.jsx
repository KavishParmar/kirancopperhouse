import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, canonical }) {
  const baseTitle = 'Kiran Copper House | Mobile Shop in Rajgarh Dhar';
  const finalTitle = title ? `${title} | Kiran Copper House` : baseTitle;
  const finalDescription = description ||
    'Top mobile shop in Rajgarh, Dhar offering latest smartphones, accessories, repairs & services. Owned by Lucky Jain.';

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
    </Helmet>
  );
}
