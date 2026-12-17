import { buildLlmsFull, textHeaders } from '@/lib/llmsText';

export function GET() {
  return new Response(buildLlmsFull(), { headers: textHeaders });
}
