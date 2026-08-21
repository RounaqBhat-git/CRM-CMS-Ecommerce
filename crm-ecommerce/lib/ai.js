/**
 * Thin wrapper around the Groq Chat Completions API (OpenAI-compatible).
 * Requires GROQ_API_KEY to be set in environment variables.
 * Free tier available at console.groq.com — no credit card required.
 */

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-120b';

async function complete(systemPrompt, userPrompt) {
  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured.');
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message ?? `Groq API error ${res.status}`);
  }

  const json = await res.json();
  return json.choices[0].message.content.trim();
}

export async function generateProductDescription(productName, details = '') {
  const system =
    'You are a helpful e-commerce copywriter. Write concise, engaging product descriptions.';
  const user = `Product: ${productName}\nDetails: ${details}\n\nWrite a 2-3 sentence product description.`;
  return complete(system, user);
}

export async function generateBlogContent(title, outline = '') {
  const system =
    'You are a skilled blog writer. Write well-structured, engaging blog posts.';
  const user = `Title: ${title}\nOutline: ${outline}\n\nWrite a full blog post.`;
  return complete(system, user);
}
