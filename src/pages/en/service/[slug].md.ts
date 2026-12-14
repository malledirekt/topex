import type { APIRoute } from 'astro';
import { servicePagesEn } from '../../../data/en';
import { serviceMarkdown, markdownResponse } from '../../../lib/markdown';
export function getStaticPaths() {
  return servicePagesEn.map((page) => ({ params: { slug: page.slug }, props: { page } }));
}
export const GET: APIRoute = ({ props }) => markdownResponse(serviceMarkdown(props.page, 'en'));
