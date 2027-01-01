// Meow English Academy - Cloudflare Worker
// Required Cloudflare Secret: GEMINI_API_KEY
// Chat-only Gemini Worker. Google Search is handled separately by Google Programmable Search Engine.
const MODEL = 'gemini-3.5-flash-lite';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const JSON_HEADERS = { ...CORS, 'Content-Type': 'application/json; charset=utf-8' };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'POST') return json({ error: 'Use POST method.' }, 405);

    try {
      if (!env.GEMINI_API_KEY) throw new Error('Cloudflare-এ GEMINI_API_KEY Secret সেট করা নেই।');

      const body = await request.json();
      const message = String(body.message || '').trim();
      if (!message) return json({ error: 'প্রশ্ন লিখে পাঠাও।' }, 400);

      const systemInstruction = 'তুমি Meow AI, একজন ধৈর্যশীল ও বন্ধুসুলভ শিক্ষক। সহজ বাংলায় উত্তর দাও। ইংরেজি শেখানোর সময় নিয়ম, formula, উদাহরণ এবং বাংলা অর্থ দাও। ব্যবহারকারীর ইংরেজির ভুল ভদ্রভাবে ঠিক করে দাও। উত্তর ধাপে ধাপে বোঝাও।';

      const payload = {
        model: MODEL,
        input: message,
        system_instruction: systemInstruction,
        store: false,
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': env.GEMINI_API_KEY,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        const message = data?.error?.message || data?.message || `Gemini API error ${response.status}`;
        throw new Error(message);
      }

      const answerParts = [];
      const sources = [];
      for (const step of (data.steps || [])) {
        if (step.type === 'model_output') {
          for (const item of (step.content || [])) {
            if (item.type === 'text' && item.text) {
              answerParts.push(item.text);
              for (const annotation of (item.annotations || [])) {
                if (annotation.type === 'url_citation' && annotation.url) {
                  sources.push({ title: annotation.title || 'ওয়েব সোর্স', url: annotation.url, snippet: '' });
                }
              }
            }
          }
        }
        if (step.type === 'google_search_result') {
          for (const result of (step.result || [])) {
            if (result.url) sources.push({ title: result.title || 'ওয়েব সোর্স', url: result.url, snippet: '' });
          }
        }
      }

      const uniqueSources = [...new Map(sources.map(source => [source.url, source])).values()].slice(0, 8);
      const answer = answerParts.join('\n').trim() || 'এই মুহূর্তে উত্তর পাওয়া যায়নি।';
      return json({ answer, sources: uniqueSources });
    } catch (error) {
      return json({ error: error?.message || 'Unknown error' }, 500);
    }
  },
};
