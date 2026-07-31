import type { PortableTextBlock } from '@portabletext/react';

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface Author {
  _id?: string;
  name: string;
  slug: string;
  image?: SanityImage;
  bio?: string;
}

export interface Category {
  _id?: string;
  title: string;
  slug: string;
  description?: string;
  postCount?: number;
}

export interface PostCard {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage: SanityImage;
  publishedAt: string;
  featured?: boolean;
  author?: Author;
  category?: Category;
}

export interface PostDetail extends PostCard {
  content?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: SanityImage;
}

export interface SiteSettings {
  siteTitle: string;
  description?: string;
  logo?: SanityImage;
  favicon?: SanityImage;
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
}
