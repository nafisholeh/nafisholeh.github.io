import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { illustration } from '../../art';
import { TOPIC_ART } from '../../notes';

// Share image for LinkedIn and chat apps: the page's illustration on paper. No text, so no font is needed
// on the build server; the app shows the title next to the picture.
export async function getStaticPaths() {
  const work = await getCollection('work');
  const notes = await getCollection('notes');

  return [
    ...work.map((w) => ({ params: { slug: `work/${w.id}` }, props: { art: w.data.art } })),
    ...notes.map((n) => ({ params: { slug: `notes/${n.id}` }, props: { art: n.data.art ?? TOPIC_ART[n.data.topic] } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const { bg, inner } = illustration(props.art);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f3efe6"/>
    <rect x="40" y="40" width="1120" height="550" rx="40" fill="${bg}"/>
    <g transform="translate(40 52.5) scale(1.75)">${inner}</g>
  </svg>`;

  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};
