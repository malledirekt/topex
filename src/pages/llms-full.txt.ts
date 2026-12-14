// /llms-full.txt – vollständiger Text aller Seiten (DE + EN) für KI-Assistenten.
import type { APIRoute } from 'astro';
import { fullText } from '../lib/markdown';
export const GET: APIRoute = () => new Response(fullText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
