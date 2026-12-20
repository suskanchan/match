import { fetchPosts } from '~/utils/blog';

// Shared copy and colours for the blog's category pages.
// Colours match the cover art used for each category.
export const categoryInfo: Record<string, { description: string; color: string }> = {
  'Content Marketing': {
    description:
      'Planning and strategy for small-business content: blog ideas, editorial calendars, useful formats and ways to measure results.',
    color: '#dcff44',
  },
  'Content Writing': {
    description:
      'Guidance on writing useful web content, from research and structure to editing, clarity and audience-focused articles.',
    color: '#9dd5c4',
  },
  Copywriting: {
    description:
      'Advice on website copy, headlines, product messaging and calls to action that help turn readers into enquiries.',
    color: '#ff9e8a',
  },
  SEO: {
    description:
      'Practical SEO guidance for small businesses, covering keywords, local search, technical basics and useful content.',
    color: '#92b8ff',
  },
  Website: {
    description:
      'Guides to website planning, landing pages, usability and improvements that help small-business sites work better.',
    color: '#ffcf66',
  },
  WordPress: {
    description:
      'WordPress guidance for business websites, including plugins, hosting, security, performance and maintenance.',
    color: '#c9b3fa',
  },
};

export const categoryColor = (title?: string) => (title && categoryInfo[title]?.color) || '#d8f651';

export interface Counted {
  title: string;
  slug: string;
  count: number;
}

/** Categories with published post counts, A to Z. */
export const getCategoryList = async (): Promise<Counted[]> => {
  const posts = await fetchPosts();
  const map = new Map<string, Counted>();
  for (const post of posts) {
    if (!post.category?.slug) continue;
    const hit = map.get(post.category.slug);
    if (hit) hit.count++;
    else map.set(post.category.slug, { title: post.category.title, slug: post.category.slug, count: 1 });
  }
  return [...map.values()].sort((a, b) => a.title.localeCompare(b.title));
};

/** Tags with published post counts, A to Z. */
export const getTagList = async (): Promise<Counted[]> => {
  const posts = await fetchPosts();
  const map = new Map<string, Counted>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      if (!tag?.slug) continue;
      const hit = map.get(tag.slug);
      if (hit) hit.count++;
      else map.set(tag.slug, { title: tag.title, slug: tag.slug, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => a.title.localeCompare(b.title));
};
