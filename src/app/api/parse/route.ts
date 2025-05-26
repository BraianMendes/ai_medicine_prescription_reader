import { NextRequest, NextResponse } from "next/server";
import { normalize, extract } from "@/utils/parser";
import { db } from "@/lib/db";
import fs from "fs";
import path from "path";

// POST: Lógica principal OCR+Busca
export async function POST(req: NextRequest) {
  let text: string | undefined;
  try {
    // Body parse
    try {
      const body = await req.json();
      text = body.text;
      console.log("[API] OCR recebido:", text?.slice(0, 150));
    } catch (err) {
      console.error("[API] Erro ao fazer o parse do body JSON:", err);
      return NextResponse.json(
        { error: "Falha ao ler o corpo da requisição.", details: err instanceof Error ? err.message : err },
        { status: 400 }
      );
    }

    if (!text || typeof text !== "string" || text.length < 5) {
      console.log("[API] Erro: Texto não fornecido ou muito curto.");
      return NextResponse.json(
        { error: "Texto não fornecido ou muito curto." },
        { status: 400 }
      );
    }

    // Confere arquivo do banco existe
    const dbPath = path.join(process.cwd(), "data", "meds-temp.db");
    if (!fs.existsSync(dbPath)) {
      console.error("[API] Arquivo de banco de dados não encontrado:", dbPath);
      return NextResponse.json(
        { error: "Arquivo de banco de dados não encontrado.", dbPath },
        { status: 500 }
      );
    }

    // Normalização e parser
    const normalized = normalize(text);
    console.log("[API] Texto normalizado:", normalized?.slice(0, 200));
    const result = extract(normalized);
    console.log("[API] Resultado do extract:", result);

    if (!result || !result.name || !result.quantity) {
      console.log("[API] Erro: Parsing failed.");
      return NextResponse.json({ error: "Parsing failed", details: result }, { status: 422 });
    }

    const { name, quantity } = result;
    console.log("[API] Name extraído:", name, "| Quantity extraída:", quantity);

    // Confere tabela existe
    try {
      db.prepare("SELECT 1 FROM meds LIMIT 1").get();
    } catch (dbErr) {
      console.error("[API] Erro: Tabela 'meds' não encontrada!", dbErr);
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
    console.log("[API] Buscando no banco por:", searchTerm);
    const row = stmt.get({ nome: searchTerm }) as { ean: string; nome_padronizado: string } | undefined;
    console.log("[API] Resultado query banco:", row);

    if (!row) {
      console.log("[API] Erro: Medicamento não cadastrado para", searchTerm);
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
    console.log("[API] Medicamento encontrado! EAN:", ean, "Nome no banco:", nome_padronizado);
    return NextResponse.json({ medicamento: nome_padronizado, ean, quantidade: quantity });

  } catch (err: any) {
    console.error("[API] Erro interno (catch principal):", err);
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
  try {
    // Teste arquivo
    const dbPath = path.join(process.cwd(), "data", "meds-temp.db");
    const exists = fs.existsSync(dbPath);
    let dbStatus = "ok";
    let medsCount = 0;
    if (exists) {
      try {
        // Testa se tabela existe e conta quantos meds há
        db.prepare("SELECT 1 FROM meds LIMIT 1").get();
        const row = db.prepare("SELECT COUNT(*) as count FROM meds").get() as { count: number } | undefined;
        medsCount = row?.count ?? 0;
      } catch (err) {
        dbStatus = "erro";
      }
    } else {
      dbStatus = "not found";
    }

    return NextResponse.json({
      status: "ok",
      env: process.env.NODE_ENV,
      dbFile: exists ? "ok" : "not found",
      dbStatus,
      medsCount,
      now: new Date().toISOString(),
      hint: "Esta é uma rota de healthcheck. Se DB estiver ok, backend está no ar.",
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        status: "erro",
        error: err?.message || JSON.stringify(err),
        stack: err?.stack || null,
      },
      { status: 500 }
    );
  }
}
