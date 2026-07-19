import React from 'react';
import { Product } from '@/types';

interface OrganizationSchemaProps {
  type: 'organization';
}

interface WebSiteSchemaProps {
  type: 'website';
}

interface ProductSchemaProps {
  type: 'product';
  product: Product;
}

interface BreadcrumbSchemaProps {
  type: 'breadcrumb';
  items: { name: string; url: string }[];
}

interface FAQSchemaProps {
  type: 'faq';
  questions: { question: string; answer: string }[];
}

type StructuredDataProps =
  | OrganizationSchemaProps
  | WebSiteSchemaProps
  | ProductSchemaProps
  | BreadcrumbSchemaProps
  | FAQSchemaProps;

export const StructuredData: React.FC<StructuredDataProps> = (props) => {
  let schemaData: object = {};

  if (props.type === 'organization') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'NOVAIRE Atelier',
      url: 'https://novaire-studios.com',
      logo: 'https://novaire-studios.com/logo.png',
      sameAs: [
        'https://instagram.com/novaire.studios',
        'https://twitter.com/novairestudios',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-98765-43210',
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
    };
  } else if (props.type === 'website') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'NOVAIRE Atelier',
      url: 'https://novaire-studios.com',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://novaire-studios.com/shop?search={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    };
  } else if (props.type === 'product') {
    const { product } = props;
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images,
      description: product.description,
      sku: product.id,
      brand: {
        '@type': 'Brand',
        name: 'NOVAIRE',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: `https://novaire-studios.com/product/${product.slug}`,
        seller: {
          '@type': 'Organization',
          name: 'NOVAIRE Atelier',
        },
      },
      aggregateRating: product.rating
        ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount || 12,
          }
        : undefined,
    };
  } else if (props.type === 'breadcrumb') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: props.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };
  } else if (props.type === 'faq') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.questions.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.answer,
        },
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
