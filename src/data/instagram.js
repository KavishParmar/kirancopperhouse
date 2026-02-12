import { instagramFeed, instagramMeta } from './instagram-feed.js';

const placeholder = '/images/instagram-placeholder.svg';

const makeItem = (post) => ({
  link: post.link,
  image: post.image || placeholder,
  alt: post.alt || `Instagram post by @${instagramMeta.username}`,
  caption: post.caption || `Latest update from @${instagramMeta.username}`,
  isVideo: Boolean(post.isVideo),
});

const fallbackPosts = Array.from({ length: 9 }).map(() => ({
  link: `https://www.instagram.com/${instagramMeta.username}/`,
  image: placeholder,
  alt: `Instagram post by @${instagramMeta.username}`,
  caption: `Follow @${instagramMeta.username}`,
  isVideo: false,
}));

export const homeInstagram = (instagramFeed.length ? instagramFeed : fallbackPosts)
  .slice(0, 9)
  .map(makeItem);

export const feedInstagram = (instagramFeed.length ? instagramFeed : fallbackPosts)
  .slice(0, 12)
  .map(makeItem);
