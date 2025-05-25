import { NextRequest, NextResponse } from 'next/server';
import { recognize } from '@/utils/ocr';
import { normalize, extract } from '@/utils/parser';
import { db } from '@/lib/db';

/**
 * Handler POST /api/parse
 */
export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json(); // espera base64
    const buffer = Buffer.from(image, 'base64');

    // OCR
    const text = await recognize(buffer);
    // Parser
    const normalized = normalize(text);
    const result = extract(normalized);
    if (!result) {
      return NextResponse.json({ error: 'Parsing failed' }, { status: 422 });
    }

    const { name, quantity } = result;
    // Prepare statement com tipagem para ean
    const stmt = db.prepare<{ ean: string }, { ean: string }>(
      'SELECT ean FROM meds WHERE lower(nome_padronizado) = ?'
    );
    const row = stmt.get({ ean: name.toLowerCase() }) as { ean: string } | undefined;
    if (!row) {
      return NextResponse.json({ error: 'Medicamento não cadastrado' }, { status: 404 });
    }

    const { ean } = row;
    return NextResponse.json({ medicamento: name, ean, quantidade: quantity });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
