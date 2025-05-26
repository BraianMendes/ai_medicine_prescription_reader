import { NextRequest, NextResponse } from "next/server";
import { normalize, extract } from "@/utils/parser";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json(); // agora recebe o texto OCR
    console.log("OCR recebido:", text);

    if (!text) {
      console.log("Erro: Texto não fornecido.");
      return NextResponse.json(
        { error: "Texto não fornecido." },
        { status: 400 },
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

    // Busca no banco
    const stmt = db.prepare<{ ean: string }>(
      "SELECT ean, nome_padronizado FROM meds WHERE lower(nome_padronizado) LIKE '%' || :ean || '%'",
    );
    console.log("Buscando por:", name.toLowerCase());
    const row = stmt.get({ ean: name.toLowerCase() }) as
      | { ean: string; nome_padronizado: string }
      | undefined;
    console.log("Resultado query banco:", row);

    if (!row) {
      console.log("Erro: Medicamento não cadastrado para", name.toLowerCase());
      return NextResponse.json(
        { error: "Medicamento não cadastrado" },
        { status: 404 },
      );
    }

    const { ean } = row;
    console.log("Medicamento encontrado! EAN:", ean);
    return NextResponse.json({ medicamento: name, ean, quantidade: quantity });
  } catch (err) {
    console.error("Erro interno:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
