import { parse } from "@std/csv";

// Load CSV data on startup
const csvText = await Deno.readTextFile("./sqllitedb/Quotes.csv");
const records = parse(csvText, { skipFirstRow: true });

const quotes = records.map((row: Record<string, string>) => ({
  post_content: row.post_content,
  post_type: row.post_type,
  post_date: row.post_date,
}));

// Get a random quote
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// HTTP Server
Deno.serve((req: Request) => {
  const url = new URL(req.url);

  if (url.pathname === "/quote" && req.method === "GET") {
    const quote = getRandomQuote();
    return new Response(JSON.stringify(quote), {
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ error: "Not Found" }), {
    status: 404,
    headers: { "Content-Type": "application/json" },
  });
});