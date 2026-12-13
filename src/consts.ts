export const SITE_TITLE = "Angie's Silly Site";
export const SITE_DESCRIPTION =
  "angie's corner of the internet — games, code, VR, music, and random blog posts.";
export const SITE_AUTHOR = 'Angie';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Music', href: '/music/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Photography', href: '/photography/' },
];

// Edit social links here; the sidebar and About page both read this list.
export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/applefell' },
  { label: 'Instagram', href: 'https://www.instagram.com/apple.fell/' },
  { label: 'Twitter', href: 'https://twitter.com/Glue_is_Good' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCfSnAcA-SQIrybnf3dAOo3Q' },
  { label: 'Last.fm', href: 'https://www.last.fm/user/Apple_Fell' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/applefell.bsky.social' },
  { label: 'RSS', href: '/rss.xml' },
];

// The sidebar's "Currently" box. Edit a value, or add a line to add a row, e.g.
// { label: 'Playing', value: 'Game name' },
export const CURRENTLY: { label: string; value: string }[] = [
  { label: 'Listening to', value: 'NITROUS — Don Toliver' },
];
