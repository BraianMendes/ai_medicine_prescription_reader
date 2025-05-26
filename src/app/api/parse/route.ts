export const runtime = "nodejs"; // Importantíssimo para garantir Node.js e acesso a disco!

import { NextRequest, NextResponse } from "next/server";
import { normalize, extract } from "@/utils/parser";
import { db } from "@/lib/db";

// POST: Lógica principal OCR+Busca
export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string" || text.length < 5) {
      return NextResponse.json(
        { error: "Texto não fornecido ou muito curto." },
        { status: 400 }
      );
    }

    // Normalização e parser
    const normalized = normalize(text);
    const result = extract(normalized);

    if (!result || !result.name || !result.quantity) {
      return NextResponse.json({ error: "Parsing failed", details: result }, { status: 422 });
    }

    const { name, quantity } = result;

    // Confere tabela existe
    try {
      db.prepare("SELECT 1 FROM meds LIMIT 1").get();
    } catch (dbErr) {
      return NextResponse.json(
        { error: "Tabela de medicamentos não encontrada. Verifique o deploy do banco de dados.", details: dbErr instanceof Error ? dbErr.message : dbErr },
        { status: 500 }
      );
    }

    // Query LIKE (tolerante)
    const searchTerm = name.toLowerCase();
    const stmt = db.prepare(
      "SELECT ean, nome_padronizado FROM meds WHERE lower(nome_padronizado) LIKE '%' || :nome || '%'"
    );
    const row = stmt.get({ nome: searchTerm }) as { ean: string; nome_padronizado: string } | undefined;

    if (!row) {
      return NextResponse.json(
        {
          error: "Medicamento não cadastrado",
          searched: searchTerm,
          exemplosEsperados: [
            "uninaltrex 50mg",
            "dipirona sodica 500mg",
            "paracetamol 500mg",
            "cloridrato de metformina 500mg"
          ]
        },
        { status: 404 }
      );
    }

    const { ean, nome_padronizado } = row;
    return NextResponse.json({ medicamento: nome_padronizado, ean, quantidade: quantity });

  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Internal server error",
        details: err?.message || JSON.stringify(err),
        stack: err?.stack || null
      },
      { status: 500 }
    );
  }
}

// GET: Healthcheck básico
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "API Parse endpoint está funcionando",
    timestamp: new Date().toISOString(),
  });
}
