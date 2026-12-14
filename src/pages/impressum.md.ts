import type { APIRoute } from 'astro';
import { impressumMarkdown, markdownResponse } from '../lib/markdown';
export const GET: APIRoute = () => markdownResponse(impressumMarkdown());
