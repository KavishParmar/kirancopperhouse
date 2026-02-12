import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const USERNAME = 'kiran.copper.house';
const REQUEST_HEADERS = {
  'x-ig-app-id': '936619743392459',
  'x-asbd-id': '129477',
  'user-agent': 'Mozilla/5.0',
  accept: '*/*',
  referer: 'https://www.instagram.com/',
};

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, 'src', 'data', 'instagram-feed.js');
const IMAGE_DIR = path.join(ROOT, 'public', 'images', 'instagram');

async function fetchJson(url) {
  const args = [url, '--silent'];
  for (const [name, value] of Object.entries(REQUEST_HEADERS)) {
    args.push('-H', `${name}: ${value}`);
  }

  const output = execFileSync('curl.exe', args, { encoding: 'utf8' });
  return JSON.parse(output);
}

function downloadImage(url, outputFile) {
  execFileSync('curl.exe', ['-L', '--silent', url, '-o', outputFile]);
}

function makeCaption(isVideo) {
  return isVideo
    ? `Instagram reel from @${USERNAME}`
    : `Instagram photo from @${USERNAME}`;
}

async function fetchFeed() {
  const profileUrl = `https://i.instagram.com/api/v1/users/web_profile_info/?username=${USERNAME}`;
  const profile = await fetchJson(profileUrl);
  const user = profile?.data?.user;

  if (!user) {
    throw new Error('Could not fetch Instagram profile feed.');
  }

  const edges = user?.edge_owner_to_timeline_media?.edges || [];
  await fs.mkdir(IMAGE_DIR, { recursive: true });

  const feed = [];

  for (const edge of edges) {
    const node = edge?.node;
    if (!node?.shortcode) continue;

    const isVideo = Boolean(node.is_video);
    const code = node.shortcode;
    const localImagePath = path.join(IMAGE_DIR, `${code}.jpg`);
    const sourceImage = node.display_url || node.thumbnail_src;

    if (sourceImage) {
      try {
        downloadImage(sourceImage, localImagePath);
      } catch (error) {
        // Keep feed entry even if one image fails to download.
      }
    }

    feed.push({
      id: String(node.id || code),
      shortcode: code,
      link: `https://www.instagram.com/p/${code}/`,
      image: `/images/instagram/${code}.jpg`,
      isVideo,
      category: isVideo ? 'Reels' : 'Photos',
      caption: makeCaption(isVideo),
      alt: `${isVideo ? 'Instagram reel' : 'Instagram post'} by @${USERNAME}`,
      timestamp: node.taken_at_timestamp || null,
    });
  }

  return {
    username: USERNAME,
    fullName: user.full_name || USERNAME,
    postsCount: user?.edge_owner_to_timeline_media?.count || feed.length,
    followers: user?.edge_followed_by?.count || null,
    following: user?.edge_follow?.count || null,
    refreshedAt: new Date().toISOString(),
    feed,
  };
}

async function writeData(data) {
  const body = `export const instagramMeta = ${JSON.stringify({
    username: data.username,
    fullName: data.fullName,
    postsCount: data.postsCount,
    followers: data.followers,
    following: data.following,
    refreshedAt: data.refreshedAt,
  }, null, 2)};\n\nexport const instagramFeed = ${JSON.stringify(data.feed, null, 2)};\n`;

  await fs.writeFile(OUT_FILE, body, 'utf8');
}

(async () => {
  const data = await fetchFeed();
  await writeData(data);
  console.log(`Synced ${data.feed.length} posts from @${data.username} into src/data/instagram-feed.js`);
})();
