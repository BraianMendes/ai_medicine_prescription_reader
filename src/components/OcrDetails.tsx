import { Box, Paper, Typography } from "@mui/material";
import OcrResultAccordion from "@/components/OcrResultAccordion";

interface OcrDetailsProps {
  ocrText: string | null;
  error: string | null;
}

export default function OcrDetails({ ocrText, error }: OcrDetailsProps) {
  if (!ocrText && !error) return null;
  return (
    <Box
      sx={{
        maxWidth: 1100,
        mx: "auto",
        mt: 5,
        p: { xs: 2, md: 4 },
        bgcolor: "#f7fafd",
        borderRadius: 3,
        boxShadow: { xs: 0, md: 2 },
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "primary.main",
          fontWeight: 700,
          mb: 1,
          letterSpacing: 0.5,
        }}
      >
        Detalhes da Operação
      </Typography>
      {ocrText && <OcrResultAccordion ocrText={ocrText} />}
      {error && (
        <Paper
          sx={{
            bgcolor: "#ffeaea",
            border: "1px solid #ffb6b6",
            p: 2,
            my: 2,
            color: "#b71c1c",
            fontSize: "1rem",
            fontWeight: 500,
          }}
        >
          <strong>Erro detalhado:</strong>
          <br />
          {error}
        </Paper>
      )}
    </Box>
  );
}
