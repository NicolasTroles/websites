import { buildLlmsTxt, textHeaders } from '@/lib/llmsText';

export function GET() {
  return new Response(buildLlmsTxt(), { headers: textHeaders });
}
