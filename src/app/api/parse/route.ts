import { NextRequest, NextResponse } from "next/server";
import { normalize, extract } from "@/utils/parser";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  let text: string | undefined;
  try {
    // Protege parsing do JSON de request
    try {
      const body = await req.json();
      text = body.text;
      console.log("OCR recebido:", text);
    } catch (err) {
      console.error("Erro ao fazer o parse do body JSON:", err);
      return NextResponse.json(
        { error: "Falha ao ler o corpo da requisição.", details: err instanceof Error ? err.message : err },
        { status: 400 }
      );
    }

    if (!text) {
      console.log("Erro: Texto não fornecido.");
      return NextResponse.json(
        { error: "Texto não fornecido." },
        { status: 400 }
      );
    }

    // Normaliza
    const normalized = normalize(text);
    console.log("Texto normalizado:", normalized);

    // Extrai medicamento
    const result = extract(normalized);
    console.log("Resultado do extract:", result);

    if (!result) {
      console.log("Erro: Parsing failed.");
      return NextResponse.json({ error: "Parsing failed" }, { status: 422 });
    }

    const { name, quantity } = result;
    console.log("Name extraído:", name);
    console.log("Quantity extraída:", quantity);

    // Confirma que a tabela existe (proteção extra em produção)
    try {
      db.prepare("SELECT 1 FROM meds LIMIT 1").get();
    } catch (dbErr) {
      console.error("Erro: Tabela 'meds' não encontrada!", dbErr);
      return NextResponse.json(
        { error: "Tabela de medicamentos não encontrada. Verifique o deploy do banco de dados.", details: dbErr instanceof Error ? dbErr.message : dbErr },
        { status: 500 }
      );
    }

    // Busca por LIKE, para maior tolerância ao nome
    const stmt = db.prepare<{ ean: string }>(
      "SELECT ean, nome_padronizado FROM meds WHERE lower(nome_padronizado) LIKE '%' || :ean || '%'"
    );
    console.log("Buscando no banco por:", name.toLowerCase());
    const row = stmt.get({ ean: name.toLowerCase() }) as
      | { ean: string; nome_padronizado: string }
      | undefined;
    console.log("Resultado query banco:", row);

    if (!row) {
      console.log("Erro: Medicamento não cadastrado para", name.toLowerCase());
      return NextResponse.json(
        {
          error: "Medicamento não cadastrado",
          searched: name.toLowerCase(),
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
    console.log("Medicamento encontrado! EAN:", ean, "Nome no banco:", nome_padronizado);
    return NextResponse.json({ medicamento: nome_padronizado, ean, quantidade: quantity });

  } catch (err: any) {
    // Sempre retorne JSON, nunca deixe erro vazar HTML!
    console.error("Erro interno (catch principal):", err);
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
