'use client';

import { useState, ChangeEvent, FormEvent } from 'react';

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<{ medicamento: string; ean: string; quantidade: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files && event.target.files[0];
    if (!selected) return;
    setFile(selected);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreview(reader.result);
      }
    };
    reader.readAsDataURL(selected);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!preview) {
      setError('Selecione uma imagem antes de enviar.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // Extrai o base64 sem o prefixo
      const base64 = preview.split(',')[1];
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Erro ao processar a imagem.');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Falha na requisição.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Upload de Receita Médica</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {preview && (
          <img src={preview} alt="Preview" className="max-h-48 object-contain" />
        )}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-2 rounded disabled:opacity-50"
        >
          {loading ? 'Processando...' : 'Enviar'}
        </button>
      </form>

      <div className="mt-6">
        {error && <p className="text-red-600">{error}</p>}
        {result && (
          <div className="bg-gray-100 p-4 rounded">
            <p><strong>Medicamento:</strong> {result.medicamento}</p>
            <p><strong>EAN:</strong> {result.ean}</p>
            <p><strong>Quantidade:</strong> {result.quantidade}</p>
          </div>
        )}
      </div>
    </div>
  );
}
