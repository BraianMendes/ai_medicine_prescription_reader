// src/components/Footer.tsx
"use client";

import { Box, Typography, Link as MuiLink } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        bgcolor: "#fff",
        borderTop: "1.5px solid #BFC9CA",
        boxShadow: "0 -2px 8px 0 rgba(34, 48, 84, 0.03)",
        py: 2,
        px: 2,
        mt: 8,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontWeight: 500, fontSize: 16 }}
      >
        Criado por{" "}
        <MuiLink
          href="https://www.linkedin.com/in/BraianMendes"
          target="_blank"
          rel="noopener"
          underline="hover"
          sx={{
            fontWeight: 700,
            color: "#0B3D91",
            letterSpacing: 0.4,
            ml: 0.2,
            "&:hover": {
              color: "silver",
            },
          }}
        >
          @BraianMendes
        </MuiLink>{" "}
        · {new Date().getFullYear()}
      </Typography>
    </Box>
  );
}
