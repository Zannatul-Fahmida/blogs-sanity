import { type SchemaTypeDefinition } from 'sanity';

import { post } from './documents/post';
import { author } from './documents/author';
import { category } from './documents/category';
import { siteSettings } from './documents/siteSettings';
import { blockContent } from './objects/blockContent';

export const schemaTypes: SchemaTypeDefinition[] = [
  post,
  author,
  category,
  siteSettings,
  blockContent,
];

export { post, author, category, siteSettings, blockContent };
