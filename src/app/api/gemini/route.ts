export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("API RESPONSE:", data);

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    return Response.json({ result: text });
  } catch (err) {
    console.log("API ERROR:", err);
    return Response.json({ result: "Error running AI" }, { status: 500 });
  }
}