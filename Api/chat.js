export async function POST(request) {
  const { contents, systemInstruction } = await request.json();
  const apiKey = process.env.GEMINI_API_KEY;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction, contents })
    }
  );

  const data = await response.json();
  return Response.json(data, { status: response.status });
}