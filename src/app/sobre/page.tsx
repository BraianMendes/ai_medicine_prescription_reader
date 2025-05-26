"use client";

import {
  Container,
  Box,
  Typography,
  Paper,
  Link,
  Divider,
} from "@mui/material";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function SobrePage() {
  return (
    <Container maxWidth="md" sx={{ pt: 12, pb: 8 }}>
      <NavBar />
      <Paper
        elevation={2}
        sx={{
          bgcolor: "#F6F7FB",
          borderRadius: 3,
          p: { xs: 2, md: 5 },
          boxShadow: "0 4px 24px 0 rgba(34, 48, 84, 0.06)",
          mb: 5,
        }}
      >
        {/* Seção 1: Sobre a POC */}
        <Typography
          variant="h4"
          sx={{ color: "#0B3D91", fontWeight: 700, mb: 2 }}
        >
          Sobre este Projeto
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Esta aplicação é uma <strong>POC</strong> (Proof of Concept, ou Prova
          de Conceito). O objetivo é demonstrar e validar rapidamente uma
          solução de leitura e explicação de receitas médicas, utilizando
          técnicas modernas de OCR e Inteligência Artificial.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Por ser uma POC, esta aplicação pode apresentar erros, está em
          constante evolução e não deve ser usada em produção. O foco é testar
          ideias, avaliar a viabilidade técnica e aprender durante o processo.
          Se quiser saber mais sobre POCs, recomendamos este material:&nbsp;
          <Link
            href="https://pt.wikipedia.org/wiki/Prova_de_conceito"
            target="_blank"
            rel="noopener"
            underline="hover"
          >
            O que é uma POC? (Wikipedia)
          </Link>
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Seção 2: OCR e Tesseract */}
        <Typography
          variant="h5"
          sx={{ color: "#0B3D91", fontWeight: 600, mb: 1 }}
        >
          OCR com Tesseract.js
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          OCR (Reconhecimento Óptico de Caracteres) é a tecnologia que permite
          extrair texto de imagens, como fotos de receitas médicas. Utilizamos o{" "}
          <strong>Tesseract.js</strong>, uma das bibliotecas de OCR mais
          conhecidas do mundo open source.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          O Tesseract funciona treinando modelos capazes de identificar letras e
          palavras em diferentes línguas, mesmo em imagens de baixa qualidade.
          Isso é essencial para digitalizar documentos médicos, facilitando o
          processamento automático e o acesso a informações relevantes. Saiba
          mais em:&nbsp;
          <Link
            href="https://tesseract.projectnaptha.com/"
            target="_blank"
            rel="noopener"
            underline="hover"
          >
            tesseract.projectnaptha.com
          </Link>
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Seção 3: Normalização e Parser */}
        <Typography
          variant="h5"
          sx={{ color: "#0B3D91", fontWeight: 600, mb: 1 }}
        >
          Normalização e Parsing de Texto
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Após a extração do texto, é necessário normalizar (padronizar) o
          conteúdo para minimizar ruídos e diferenças causadas por erros do OCR,
          como letras acentuadas, variações de maiúsculas/minúsculas, e quebras
          de linha. Esse processo facilita a identificação correta dos
          medicamentos e informações relevantes na receita.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          O parser é o responsável por analisar o texto já limpo e identificar
          padrões, como nome do medicamento, dosagem e quantidade, de modo
          semi-automatizado.
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Seção 4: NLP (compromise.js) */}
        <Typography
          variant="h5"
          sx={{ color: "#0B3D91", fontWeight: 600, mb: 1 }}
        >
          Inteligência Artificial e NLP com Compromise
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Para aprimorar o entendimento do texto extraído, utilizamos a
          biblioteca <strong>compromise</strong>, uma solução de NLP
          (Processamento de Linguagem Natural). Essa tecnologia permite
          identificar entidades, números e palavras-chave no texto, tornando o
          reconhecimento mais preciso mesmo quando há pequenas falhas de OCR ou
          variações na escrita.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Saiba mais sobre a biblioteca compromise em:&nbsp;
          <Link
            href="https://compromise.cool/"
            target="_blank"
            rel="noopener"
            underline="hover"
          >
            compromise.cool
          </Link>
        </Typography>
      </Paper>
      <Footer />
    </Container>
  );
}
