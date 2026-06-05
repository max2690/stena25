import type { Metadata } from "next";

const title = "Механизированная штукатурка стен в Находке | STENA25";
const description =
  "Механизированная штукатурка стен и потолков в Находке и Приморском крае. Ровные стены по маякам. Квартиры, дома, коттеджи и коммерческие объекты. Бесплатный замер. Гарантия качества.";

const keywords = [
  "механизированная штукатурка находка",
  "штукатурка стен находка",
  "штукатурные работы находка",
  "штукатурка стен цена находка",
  "штукатурка дома находка",
  "штукатурка квартиры находка",
  "штукатурка приморский край",
  "механизированная штукатурка приморье",
  "шпаклевка стен находка",
  "подготовка стен под покраску находка",
];

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://stena25.ru"),
  title,
  description,
  keywords,
  authors: [{ name: "STENA25" }],
  creator: "STENA25",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://stena25.ru",
    siteName: "STENA25",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://stena25.ru",
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "STENA25",
  description,
  url: "https://stena25.ru",
  telephone: "+79242342525",
  email: "info@stena25.ru",
  areaServed: [
    "Находка",
    "Приморский край",
    "Врангель",
    "Партизанск",
    "Фокино",
    "Большой Камень",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Находка",
    addressRegion: "Приморский край",
    addressCountry: "RU",
  },
  priceRange: "₽₽",
  serviceType: [
    "Механизированная штукатурка стен",
    "Штукатурка потолков",
    "Шпаклевка стен",
  ],
};
