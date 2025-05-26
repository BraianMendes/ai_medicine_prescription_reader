import nlp from "compromise";

/**
 * Normaliza o texto OCR para facilitar parsing.
 */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\r?\n|\r/g, " ")
    .replace(/\s+/g, " ")
    .replace(/–/g, "-")
    .trim();
}

/**
 * Extrai nome do medicamento e quantidade.
 */
export function extract(
  text: string,
): { name: string; quantity: string } | null {
  // Tenta regex simples primeiro
  const match = text.match(
    /([a-z ]+)[\s-]+(\d+)\s?(comprimidos|tabletes|ml|mg)/i,
  );
  if (match) {
    const name = match[1].trim();
    const quantity = `${match[2]} ${match[3]}`;
    return { name, quantity };
  }

  // Fallback usando nlp para valores
  const doc = nlp(text);
  const numbers = doc.numbers().out("array");
  if (numbers.length) {
    const valueStr = numbers[0];
    const nounMatch = text.match(
      new RegExp(`\\b${valueStr}\\s?(comprimidos|tabletes|ml|mg)`, "i"),
    );
    if (nounMatch) {
      const namePart = text.split(valueStr)[0].trim();
      const quantity = `${valueStr} ${nounMatch[1]}`;
      return { name: namePart, quantity };
    }
  }

  return null;
}
