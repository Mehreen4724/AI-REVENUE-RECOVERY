import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { revenue, orders, customers, refundRate } = body;

    const prompt = `You are an ecommerce revenue analyst.

Store data:
- Revenue: £${revenue}
- Orders: ${orders}
- Customers: ${customers}
- Refund rate: ${refundRate}%

Identify:
1. The biggest problem
2. Possible cause
3. Recommended action
4. Expected business impact (HIGH, MEDIUM, or LOW)

Respond ONLY in this exact JSON format, no markdown, no extra text:
{
  "problem": "...",
  "cause": "...",
  "action": "...",
  "impact": "HIGH" | "MEDIUM" | "LOW"
}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    console.log("Groq raw response:", JSON.stringify(data));

    const text = data.choices?.[0]?.message?.content || "";
    const cleanText = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleanText);

    return NextResponse.json(result);
  } catch (error) {
    console.error("AI investigation error:", error);
    return NextResponse.json(
      { error: "Failed to investigate", details: String(error) },
      { status: 500 }
    );
  }
}