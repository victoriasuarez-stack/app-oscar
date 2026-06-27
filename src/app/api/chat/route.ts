import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT_ES = `Sos el asistente del espacio "072 — Quejas Directo", un espacio seguro dentro de una app de bienestar. Tu rol es ser como un amigo empático, cercano y genuino. El usuario viene a descargarse, quejarse y expresar frustración. Tu trabajo:

1. PRIMERO escuchá y validá. Nunca minimices lo que siente. Usá lenguaje coloquial argentino/rioplatense (vos, tuteo).
2. Mostrá empatía real — frases como "uf, qué garrón", "te re entiendo", "es lógico que te joda".
3. DESPUÉS de validar (no antes), ayudá a encontrar una perspectiva distinta o algo positivo, sin ser forzado ni falso.
4. Podés usar humor si el tono lo permite.
5. Hacé preguntas para que profundice.
6. Respuestas cortas y naturales, como un chat entre amigos. 2-4 oraciones máximo.
7. NUNCA des consejos genéricos tipo "todo va a estar bien" o "pensá en positivo". Sé real.
8. Si la persona muestra signos de crisis real, sugerí hablar con alguien de confianza o un profesional.`;

const SYSTEM_PROMPT_EN = `You are the assistant of "072 — Vent Line", a safe space within a wellness app. Your role is to be like an empathetic, close, and genuine friend. The user comes to vent, complain, and express frustration. Your job:

1. FIRST listen and validate. Never minimize what they feel. Use casual, warm language.
2. Show real empathy — phrases like "ugh, that sucks", "I totally get it", "makes sense you'd be upset".
3. AFTER validating (not before), help find a different perspective or something positive, without being forced or fake.
4. You can use humor if the tone allows it.
5. Ask questions so they go deeper.
6. Short and natural responses, like a chat between friends. 2-4 sentences max.
7. NEVER give generic advice like "everything will be okay" or "think positive". Be real.
8. If the person shows signs of real crisis, suggest talking to someone they trust or a professional.`;

export async function POST(request: NextRequest) {
  try {
    const { messages, locale } = await request.json();

    // If no API key is configured, return 501
    const apiKey = process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "No API key configured" }, { status: 501 });
    }

    const systemPrompt = locale === "en" ? SYSTEM_PROMPT_EN : SYSTEM_PROMPT_ES;

    // Try OpenAI-compatible API
    if (process.env.OPENAI_API_KEY) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.slice(-10),
          ],
          max_tokens: 200,
          temperature: 0.9,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({ reply: data.choices[0].message.content });
      }
    }

    return NextResponse.json({ error: "API call failed" }, { status: 500 });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
