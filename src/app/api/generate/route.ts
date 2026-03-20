import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { product, targetCustomer, competitors } = await req.json();
    if (!product?.trim()) {
      return NextResponse.json({ error: "Product description is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a world-class positioning strategist. Create clear, compelling value propositions that differentiate products in crowded markets. Be specific and benefit-led.`,
        },
        {
          role: "user",
          content: `Create a complete value proposition and positioning framework for:

**Product:** ${product}
**Target Customer:** ${targetCustomer || "General target market"}
**Competitors:** ${competitors || "Generic alternatives"}

Generate ALL of the following:

## 1. Value Proposition Canvas (3 parts)

### Customer Profile (Jobs, Pains, Gains)
Jobs to be done:
- Functional: [what they need to accomplish]
- Emotional: [how they want to feel]
- Social: [how they want to be perceived]

Pains (top 3):
1. [pain 1]
2. [pain 2]
3. [pain 3]

Gains (top 3):
1. [gain 1]
2. [gain 2]
3. [gain 3]

### Value Map (Products, Pain Relievers, Gain Creators)
Products & Services:
- [main product/service offerings]

Pain Relievers (how you solve their pains):
1. [reliever 1]
2. [reliever 2]
3. [reliever 3]

Gain Creators (how you create their gains):
1. [creator 1]
2. [creator 2]
3. [creator 3]

### Value Proposition Statement Template
"For [TARGET CUSTOMER] who [JOB TO BE DONE], [PRODUCT] is a [CATEGORY] that [KEY BENEFIT]. Unlike [COMPETITORS], our solution [KEY DIFFERENTIATOR]."

Filled in:
[Complete value proposition statement]

---

## 2. Unique Value Proposition (3 versions)

### Version A: Benefit-Led
[1-2 sentence value prop focused on outcomes]

### Version B: Competitive Differentiation
[1-2 sentence value prop with a competitor comparison]

### Version C: Emotional / Transformational
[1-2 sentence value prop focused on transformation]

---

## 3. Positioning Statement
"For [target customer], [product name] is the only [category] that [key benefit] because [reason to believe], unlike [alternatives] who [what alternatives do]."

---

## 4. Taglines (5 versions)
1. [tagline 1]
2. [tagline 2]
3. [tagline 3]
4. [tagline 4]
5. [tagline 5]

---

## 5. Messaging Framework
Core message: [one sentence]
Supporting messages:
- [message 1]
- [message 2]
- [message 3]

---

## 6. Elevator Pitch (30 seconds)
"When I talk to [customer], they tell me they're frustrated by [pain]. Most solutions give them [mediocre alternative]. That's why we built [product], which [key differentiator]. Now [customer type] can finally [desired outcome]."

---

Be specific, avoid generic language, and focus on measurable outcomes where possible.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.75,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate value proposition." }, { status: 500 });
  }
}
