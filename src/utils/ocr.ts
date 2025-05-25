// src/utils/ocr.ts
/**
 * Wrapper de OCR usando Tesseract.js com configuração explícita de caminhos.
 */
// Importa createWorker via require para contornar tipagens restritas do TS
const { createWorker } = require('tesseract.js');
import type { Worker } from 'tesseract.js';
import { workerPath, corePath, langPath } from './tesseractConfig';

export async function recognize(buffer: Buffer): Promise<string> {
  // Cria instância do worker passando paths e logger
  const worker: Worker = createWorker({
    workerPath,
    corePath,
    langPath,
    logger: (m: any) => console.log('[Tesseract]', m),
  } as any);

  // Carrega o core
  await worker.load();
  console.log('[OCR] Core carregado');

  // Inicializa o idioma diretamente via reinitialize
  await worker.reinitialize('por');
  console.log('[OCR] Idioma inicializado: por');

  // Executa o OCR
  const { data: { text } } = await worker.recognize(buffer);
  console.log('[OCR] Texto extraído:', text);

  // Termina o worker para liberar recursos
  await worker.terminate();
  console.log('[OCR] Worker finalizado');

  return text;
}
