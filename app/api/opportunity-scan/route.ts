import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { handle, niche, themes, faq, email } = body || {};

    if (!handle || !niche || !themes || !faq) {
      return new Response(
        JSON.stringify({ error: "Missing required fields." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const userPayload = { handle, niche, themes, faq, email };

    const systemPrompt = `
You are an expert freedom-business strategist for travel creators.
The user is a travel influencer who does NOT want to sell to their audience publicly.
They want to create premium PRIVATE offers ($2k–$5k) for high-value clients who relate to their lifestyle.

Your job:
1) Summarize their monetizable creator identity and strengths based on the input JSON.
2) Generate 3–5 types of high-value PRIVATE clients (outside their audience) who would pay $2k–$5k to work with them.
3) Generate 3–5 premium offer ideas in the $2k–$5k range that match their identity, niche, and what people ask them about.
4) Show a simple “opportunity gap” section, for example:
   "If you work with 1 private client per month at $2,500, that’s $2,500/month.
    With 2 private clients per month at $2,500, that’s $5,000/month."
   Base this purely on offer price x clients, NOT on their current income.
5) End with a clear CTA:
   "If you want help choosing one of these offers and landing your first private client,
    DM me 'PRIVATE CLIENT' or reply to this message."

Formatting rules:
- Return plain text only (no markdown), friendly and confident tone.
- Use short sections with clear headings (1), (2), (3), etc.
- Do NOT talk about selling to their audience or changing their content.
- Frame everything as based on who they already are and how they already live.
`.trim();

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: JSON.stringify(userPayload) },
      ],
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content || "";

    return new Response(JSON.stringify({ text: content }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("OpenAI error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to generate opportunity map." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
