export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  siteUrl: string;
  twitterHandle: string;
  locale: string;
  type: string;
}

export const defaultSEO: SEOConfig = {
  title: 'TechProfitHub - Monetize Your Technical Skills',
  description: 'Turn your technical expertise into sustainable income. Join thousands of developers earning through subscriptions, courses, ads, and affiliate marketing.',
  keywords: [
    'tech monetization',
    'developer income',
    'programming courses',
    'affiliate marketing',
    'ad revenue',
    'subscription platform',
    'passive income for developers',
    'technical content monetization',
    'coding tutorials',
    'software development income',
  ],
  author: 'TechProfitHub Team',
  siteUrl: 'https://techprofithub.com',
  twitterHandle: '@techprofithub',
  locale: 'en_US',
  type: 'website',
};

export const articleSEO = (article: {
  title: string;
  description: string;
  publishedTime: string;
  modifiedTime: string;
  author: string;
  tags: string[];
}) => ({
  ...defaultSEO,
  title: `${article.title} - TechProfitHub`,
  description: article.description,
  keywords: [...defaultSEO.keywords, ...article.tags],
  type: 'article',
  publishedTime: article.publishedTime,
  modifiedTime: article.modifiedTime,
  author: article.author,
});

export const courseSEO = (course: {
  title: string;
  description: string;
  instructor: string;
  price: number;
  currency: string;
}) => ({
  ...defaultSEO,
  title: `${course.title} - TechProfitHub Courses`,
  description: course.description,
  type: 'product',
  availability: 'https://schema.org/InStock',
  price: course.price,
  priceCurrency: course.currency,
  seller: 'TechProfitHub',
});

export const generateStructuredData = (type: 'website' | 'article' | 'course', data?: any) => {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TechProfitHub',
    url: defaultSEO.siteUrl,
    description: defaultSEO.description,
    publisher: {
      '@type': 'Organization',
      name: 'TechProfitHub',
      logo: {
        '@type': 'ImageObject',
        url: `${defaultSEO.siteUrl}/logo512.png`,
      },
    },
  };

  switch (type) {
    case 'article':
      return {
        ...baseData,
        '@type': 'Article',
        headline: data.title,
        description: data.description,
        datePublished: data.publishedTime,
        dateModified: data.modifiedTime,
        author: {
          '@type': 'Person',
          name: data.author,
        },
        keywords: data.tags.join(', '),
      };
    case 'course':
      return {
        ...baseData,
        '@type': 'Course',
        name: data.title,
        description: data.description,
        provider: {
          '@type': 'Organization',
          name: 'TechProfitHub',
          sameAs: defaultSEO.siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          instructor: data.instructor,
        },
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: data.currency,
          availability: 'https://schema.org/InStock',
        },
      };
    default:
      return baseData;
  }
};

export const generateMetaTags = (config: Partial<SEOConfig> = {}) => {
  const seoConfig = { ...defaultSEO, ...config };
  
  return {
    title: seoConfig.title,
    meta: [
      { name: 'description', content: seoConfig.description },
      { name: 'keywords', content: seoConfig.keywords.join(', ') },
      { name: 'author', content: seoConfig.author },
      { property: 'og:title', content: seoConfig.title },
      { property: 'og:description', content: seoConfig.description },
      { property: 'og:type', content: seoConfig.type },
      { property: 'og:url', content: seoConfig.siteUrl },
      { property: 'og:locale', content: seoConfig.locale },
      { property: 'og:site_name', content: 'TechProfitHub' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: seoConfig.twitterHandle },
      { name: 'twitter:creator', content: seoConfig.twitterHandle },
      { name: 'twitter:title', content: seoConfig.title },
      { name: 'twitter:description', content: seoConfig.description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { name: 'googlebot', content: 'index, follow, max-image-preview:large' },
    ],
  };
};