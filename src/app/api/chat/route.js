import { chatModel } from "@/lib/gemini";

export async function POST(req) {
  try {
    const body = await req.json();

    const result = await chatModel.generateContent(
      body.message || "Olá"
    );

    const answer = result.response.text();

    return Response.json({
      answer,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}
