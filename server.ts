import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client if key is present
  const ai = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    : null;

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Cityscape Luxury Properties API" });
  });

  // AI Concierge Endpoint
  app.post("/api/ai/concierge", async (req, res) => {
    try {
      const { prompt, budget, location, propertyType, bedrooms } = req.body;

      if (!ai) {
        return res.json({
          reply: `Thank you for reaching out to Cityscape Luxury Properties! Based on your interest in ${location || "prime locations"} for ${propertyType || "luxury properties"}${budget ? ` around ${budget}` : ""}, our senior advisors (led by CEO Akracy Akra) recommend exploring our curated collection of waterfront mansions and executive penthouses. Please contact us directly at +234 8102889090 or cityscape@gmail.com.`,
          recommendations: [],
        });
      }

      const systemInstruction = `You are Cityscape AI Concierge, the elite real estate virtual consultant for CITYSCAPE LUXURY PROPERTIES.
You provide sophisticated, knowledgeable, and polite advice to HNWIs, investors, home buyers, and tenants looking for luxury homes, lands, and commercial real estate across Lagos, Port Harcourt, Abuja, Benin City, Uyo, Calabar, London, Dubai, and New York.
Keep your tone prestigious, helpful, and concise. Highlight key features, investment ROI, and offer to schedule a private inspection with CEO Akracy Akra or a top agent (+234 8102889090).`;

      const userContext = `Client Query: "${prompt}"
Context Filters: Location: ${location || "Any"}, Type: ${propertyType || "Any"}, Budget: ${budget || "Any"}, Bedrooms: ${bedrooms || "Any"}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: userContext,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Our concierge is at your service. How else may we assist your property acquisition?";
      res.json({ reply });
    } catch (error) {
      console.error("AI Concierge error:", error);
      res.status(500).json({
        reply: "Welcome to Cityscape Luxury Properties. Our concierge is momentarily updating live inventory. Please reach out to our team at +234 8102889090 or cityscape@gmail.com for immediate assistance.",
      });
    }
  });

  // Property Inquiry Endpoint
  app.post("/api/enquiries", (req, res) => {
    const { propertyId, propertyTitle, name, email, phone, message } = req.body;
    console.log(`[INQUIRY RECEIVED] Property: ${propertyTitle} (${propertyId}) | Client: ${name} <${email}> ${phone}`);
    res.json({
      success: true,
      message: `Thank you ${name}! Your inquiry for '${propertyTitle || "Cityscape Property"}' has been logged. An executive agent will contact you within 2 hours.`,
      referenceId: `CS-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  });

  // Appointment Booking Endpoint
  app.post("/api/appointments", (req, res) => {
    const { propertyTitle, name, email, phone, date, time, type } = req.body;
    res.json({
      success: true,
      message: `Your ${type || "In-person"} inspection for '${propertyTitle}' on ${date} at ${time} is confirmed! Our agent will meet you at the premises.`,
      confirmationCode: `APT-${Math.floor(10000 + Math.random() * 90000)}`,
    });
  });

  // Serve static files in production or use Vite middleware in dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Cityscape Luxury Properties Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
