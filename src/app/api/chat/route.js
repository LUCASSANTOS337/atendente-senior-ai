import { chatModel, embeddingModel } from "@/lib/gemini";
import { searchKnowledge } from "@/lib/rag";

export async function POST(req) {
  try {
    const body = await req.json();

    const question = body.message;

    const embeddingResult =
      await embeddingModel.embedContent(question);

    const embedding =
      embeddingResult.embedding.values;

    const chunks = await searchKnowledge(
      embedding,
      "ASFEB",
      8
    );

    const context = chunks
      .map((item) => item.text)
      .join("\n\n");

    const prompt = `
Você é a Atendente Sênior AI.

Responda utilizando APENAS o contexto abaixo.

CONTEXTO:

${context}

PERGUNTA:

${question}

Se a resposta não estiver no contexto,
diga que a informação não foi encontrada.
`;

    const result =
      await chatModel.generateContent(prompt);

    const answer = result.response.text();

    return Response.json({
      answer,
      sources: chunks.length,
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
