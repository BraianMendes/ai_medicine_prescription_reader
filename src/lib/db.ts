import Database from "better-sqlite3";
import path from "path";

// Caminho absoluto para o banco, que deve estar no repo (comitado)
const dbPath = path.join(process.cwd(), "data", "meds-temp.db");
export const db = new Database(dbPath, { readonly: true });