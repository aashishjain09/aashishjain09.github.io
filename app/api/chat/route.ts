import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Call Mistral AI API
    // Note: Replace with your actual Mistral API key
    const mistralApiKey = process.env.MISTRAL_API_KEY;
    
    if (!mistralApiKey) {
      console.warn("Mistral API key not configured");
      return NextResponse.json(
        {
          reply: "I'm currently offline. Please try again later or contact Ashish directly at your.email@example.com",
        },
        { status: 200 }
      );
    }

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${mistralApiKey}`,
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: [
          {
            role: "system",
            content: context || "You are a helpful AI assistant for a portfolio website. Keep responses concise and friendly.",
          },
          {
            role: "user",
            content: message,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Mistral API error:", error);
      return NextResponse.json(
        {
          reply: "I encountered an error processing your request. Please try again.",
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const reply =
      data.choices?.[0]?.message?.content ||
      "I couldn't generate a response. Please try again.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        reply: "An error occurred. Please try again later.",
      },
      { status: 200 }
    );
  }
}
