export async function POST() {
  return Response.json({
    geminiConfigured: !!process.env.GEMINI_API_KEY,
  });
}
