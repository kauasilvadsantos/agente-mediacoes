import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import express from "express";
import { conferir, formatoDaResposta, montarPedido, opcoesDeReserva } from "./server/defesas";

dotenv.config({ path: [".env.local", ".env"] });

const PORTA = Number(process.env.PORT) || 3000;
const CHAVE = process.env.GEMINI_API_KEY;
const MODELO = process.env.GEMINI_MODEL || "gemini-3.5-flash";
const ia = CHAVE ? new GoogleGenAI({ apiKey: CHAVE }) : null;

const app = express();
app.use(express.json({ limit: "50kb" }));

app.post("/api/generate-defense", async (req, res) => {
  const { logisticsType, sku, refundValue, sellerDefenses } = req.body ?? {};
  if (!["COLETA", "FULL"].includes(logisticsType) || !sku || !sellerDefenses) {
    return res.status(400).json({ error: "Informe o tipo de envio, o SKU e a defesa do vendedor." });
  }
  const reserva = () => opcoesDeReserva(logisticsType, sku, refundValue, sellerDefenses);
  if (!ia) return res.json(reserva());

  try {
    const resposta = await ia.models.generateContent({
      model: MODELO,
      contents: montarPedido({ logisticsType, sku, refundValue, sellerDefenses }),
      config: { responseMimeType: "application/json", responseSchema: formatoDaResposta },
    });
    return res.json(conferir(JSON.parse(resposta.text || "{}")));
  } catch (erro) {
    console.error("Gemini falhou, usando os textos de reserva:", erro instanceof Error ? erro.message : erro);
    return res.json(reserva());
  }
});

async function iniciar() {
  if (process.env.NODE_ENV === "production") {
    const dist = path.join(process.cwd(), "dist");
    app.use(express.static(dist));
    app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  } else {
    const { createServer } = await import("vite");
    app.use((await createServer({ server: { middlewareMode: true }, appType: "spa" })).middlewares);
  }
  app.listen(PORTA, () => console.log(`Agente de Mediações em http://localhost:${PORTA}`));
}

iniciar();
