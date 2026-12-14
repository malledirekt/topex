import type { APIRoute } from 'astro';
import { servicePages } from '../../data/pages';
import { serviceMarkdown, markdownResponse } from '../../lib/markdown';
export function getStaticPaths() {
  return servicePages.map((page) => ({ params: { slug: page.slug }, props: { page } }));
}
export const GET: APIRoute = ({ props }) => markdownResponse(serviceMarkdown(props.page, 'de'));
