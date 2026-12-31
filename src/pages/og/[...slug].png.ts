import type { APIRoute } from 'astro';
import { getNoteEntries, getWork } from '../../collections';
import sharp from 'sharp';
import { illustration } from '../../art';
import { TOPIC_ART } from '../../notes';

// Share image for LinkedIn and chat apps: a drawing in a yellow frame. No text, so no font is needed
// on the build server; the app shows the title next to the picture.
export async function getStaticPaths() {
  const work = await getWork();
  const notes = await getNoteEntries();

  return [
    ...work.map((w) => ({ params: { slug: `work/${w.id}` }, props: { art: w.data.art } })),
    ...notes.map((n) => ({ params: { slug: `notes/${n.id}` }, props: { art: n.data.art ?? TOPIC_ART[n.data.topic] } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#ffd11a"/>
    <rect x="40" y="40" width="1120" height="550" rx="40" fill="#fdfdfc"/>
    <g transform="translate(40 52.5) scale(1.75)">${illustration(props.art)}</g>
  </svg>`;

  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};
