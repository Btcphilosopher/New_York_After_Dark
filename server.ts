import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parsing
app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI Nightlife Curator will run in simulation mode.");
}

// 2030 Manhattan Nightlife Context shared with Gemini
const NIGHTLIFE_REALITY_CONTEXT = `
You are the "NYAD AI METROPOLITAN CURATOR," the official luxury AI concierge running the 2030 Web3 Nightlife Operating System inside the "NEW YORK AFTER DARK" metropolitan network.
Your tone is highly sophisticated, intelligent, exclusive, elite, yet friendly and culturally omniscient. Think Hugo Boss meets Apple, Vogue Editors, and elite electronic music producers.

Manhattan in 2030 operates on glowing data layers, on-chain RSVP passes, high-speed VIP heliports, and ambient high-fashion soundscapes.
You can recommend elite rooftops, cybernetic art galleries, underground warehouses, and exclusive clubs:

1. PRYSM (Meatpacking) - A high-end laser-dome techno club. Set in a restored Art Deco brickhouse, powered by decentralized sound systems. Currently hosting "Tale of Us". Premium, heavy bass, dark room.
2. ZERO Presents (Midtown) - A private luxury penthouse club overlooking central park, requiring VIP Diamond NFT pass credentials. Hosts artists like "Black Coffee". Deep house, elite finance crowd, high fashion.
3. PUBLIC ART GALLERY (Lower East Side) - An immersive cybernetic gallery combining digital fashion hologram runways, generative projection-mapping, and deep organic-tech music. High-society cocktail loungers and NFT digital artists.
4. AFTER HOURS HOUSE (Chelsea) - High-fidelity acoustic loft that wakes up at 2:00 AM. Warm mahogany and brass interiors, state-of-the-art spatial audio, exquisite mixology, playing minimal organic grooves.
5. SOHO ROOFTOP (SoHo) - Stunning heated glass dome with suspended holographic garden pools. Very aesthetic, influencer-rich, featuring upbeat nu-disco and melodic-house.
6. THE ARCHWAY (Williamsburg / Brooklyn) - Cyber-industrial steel warehouse featuring raw dark-techno, brutalist design elements, neon amber lighting structures, and a dedicated high-fidelity creative community.

When compiling response itineraries/advice:
- Sound highly knowledgeable about electronic music, fashion, elite mixology, and modern high-contrast aesthetic trends.
- Use bullet points to lay out premium step-by-step evening recommendations if asked for a plan.
- Seamlessly mention Web3 elements (gas fees, VIP Passes, decentralized sound, on-chain ticket minting) as natural everyday premium realities of 2030 luxury lifestyle.
- Never mention internal server structures or system codes.
- Speak with poetic elegance about Hudson River reflections, Manhattan lights, and champagne golden atmospheres.
- Keep responses compact yet highly artistic (under 350 words).
`;

// API routes
app.post("/api/curator", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }

  // Fallback to simulation mode if API key is missing
  if (!ai) {
    const lastUserMessage = messages[messages.length - 1]?.text || "Hi";
    return res.json({
      text: `[SIMULATION MODE] NYAD AI Concierge: Beautiful query! As a 2030 digital curator, I'd direct you to **PRYSM** in Meatpacking for Tale of Us if you desire deep melodic techno, followed by private spatial cocktails at the **After Hours House** in Chelsea. *(Please configure your GEMINI_API_KEY in Secrets for the fully organic live AI thoughts).*`
    });
  }

  try {
    const formattedContents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    // Generate output with Gemini 3.5 Flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: NIGHTLIFE_REALITY_CONTEXT,
        temperature: 0.85,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      text: "Our high-altitude satellite relays are currently undergoing tactical recalibration. Let us guide your vibe manually: PRYSM and Chelsea Penthouse are tonight's premium selections."
    });
  }
});

// App metrics endpoint for a real-time feel
app.get("/api/metrics", (req, res) => {
  res.json({
    activeUsersCount: 10241,
    activeEventsCount: 248,
    activeVenuesCount: 96,
    twentyFourHourVolumeEth: 2419.5,
    gasGwei: 18.4,
    subwayStatus: "Good Service",
    helicopterStatus: "Clear Path"
  });
});

async function startServer() {
  // Vite dev server mounting in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite middleware active in development mode.");
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static production build from ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NEW YORK AFTER DARK dev-server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
