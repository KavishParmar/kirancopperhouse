import { instagramFeed } from './instagram-feed.js';

export const galleryItems = instagramFeed.map((post) => ({
  category: post.category || (post.isVideo ? 'Reels' : 'Photos'),
  caption: post.caption,
  image: post.image,
  link: post.link,
  alt: post.alt,
  isVideo: Boolean(post.isVideo),
}));
