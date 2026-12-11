import { chatModel } from "@/lib/gemini";

export async function POST(req) {
  try {
    const body = await req.json();

    const question = body.message;

    const result = await chatModel.generateContent(
      `Responda de forma objetiva: ${question}`
    );

    const answer = result.response.text();

    return Response.json({
      answer
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Erro interno"
      },
      {
        status: 500
      }
    );
  }
}
