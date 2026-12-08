export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface AIStreamOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";

export async function* streamChatCompletion(
  messages: AIMessage[],
  options?: AIStreamOptions
): AsyncGenerator<string> {
  const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: options?.model ?? "gpt-4o-mini",
      messages,
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxTokens ?? 2048,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`AI API error: ${response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response body");

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith("data: ")) continue;
      const data = trimmed.slice(6);
      if (data === "[DONE]") return;
      try {
        const parsed = JSON.parse(data);
        const content = parsed.choices?.[0]?.delta?.content;
        if (content) yield content;
      } catch {
        // skip malformed chunks
      }
    }
  }
}

export async function generateListingDescription(params: {
  title: string;
  category: string;
  condition: string;
  price: number;
  currency: string;
  language?: string;
}): Promise<string> {
  const lang = params.language ?? "fr";
  const messages: AIMessage[] = [
    {
      role: "system",
      content: `You are an AI assistant for Tekanakoin, an agricultural marketplace for the DRC. Generate concise listing descriptions in ${lang === "fr" ? "French" : lang === "ln" ? "Lingala" : "English"} for farm lots (crop, quantity, unit, province, quality).`,
    },
    {
      role: "user",
      content: `Generate a marketplace listing description for: ${params.title}, Category: ${params.category}, Condition: ${params.condition}, Price: ${params.price} ${params.currency}`,
    },
  ];

  let result = "";
  for await (const chunk of streamChatCompletion(messages)) {
    result += chunk;
  }
  return result;
}

export async function estimatePrice(params: {
  title: string;
  category: string;
  condition: string;
  city: string;
  country: string;
}): Promise<{ estimatedPrice: number; currency: string; confidence: number; reasoning: string }> {
  const messages: AIMessage[] = [
    {
      role: "system",
      content: "You are a price estimation AI for Tekanakoin, an agricultural marketplace in the DRC. Return JSON with: estimatedPrice (number, per unit), currency (CDF or USD), confidence (0-1), reasoning (string).",
    },
    {
      role: "user",
      content: `Estimate the price for: ${params.title}, Category: ${params.category}, Condition: ${params.condition}, Location: ${params.city}, ${params.country}`,
    },
  ];

  let result = "";
  for await (const chunk of streamChatCompletion(messages, { temperature: 0.3 })) {
    result += chunk;
  }

  try {
    return JSON.parse(result);
  } catch {
    return { estimatedPrice: 0, currency: "USD", confidence: 0, reasoning: result };
  }
}

export async function moderateContent(content: string): Promise<{ safe: boolean; reason?: string }> {
  const messages: AIMessage[] = [
    {
      role: "system",
      content: 'You are a content moderation AI. Analyze if the content is appropriate for a marketplace. Return JSON: { "safe": boolean, "reason": string }',
    },
    { role: "user", content },
  ];

  let result = "";
  for await (const chunk of streamChatCompletion(messages, { temperature: 0.1 })) {
    result += chunk;
  }

  try {
    return JSON.parse(result);
  } catch {
    return { safe: true };
  }
}
