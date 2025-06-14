# Intelligent Medical Prescription Reader

![Project Demo](./public/img.png)

This project is a **Proof of Concept (POC)** web application built with [Next.js](https://nextjs.org), demonstrating the use of modern **OCR** (Optical Character Recognition) and **NLP** (Natural Language Processing) technologies to read, interpret, and standardize information extracted from medical prescriptions in image format.

## Overview

The main goal is to automate the reading and understanding of medical prescriptions using artificial intelligence, making the process faster, safer, and less prone to human error. The project leverages advanced NLP techniques to interpret extracted text, even when there are writing variations, OCR errors, or different prescription formats.

> Note: This is a simplified version created for demonstration and concept validation purposes only. It is not intended for production or real medical use.

## How It Works

1. **Image Upload:** The user uploads a photo of a medical prescription.
2. **Text Extraction (OCR):** [Tesseract.js](https://tesseract.projectnaptha.com/) is used to extract text from the image.
3. **Normalization and NLP:** The extracted text is normalized and processed with the [compromise](https://compromise.cool/) library, which identifies relevant entities such as drug name, dosage, and quantity, even in noisy or varied text.
4. **Standardization:** The system attempts to standardize the drug name and returns the extracted information in a structured way.
5. **Limitations:** As a POC, it uses a local and simplified database only for simulation, not intended for scalability or comprehensive drug coverage.

## NLP Highlights

The core intelligence of the project lies in the use of **NLP** to interpret the extracted text, going beyond simple reading. The use of [compromise](https://compromise.cool/) enables the identification of patterns, drug names, and quantities, even when the text contains common OCR or handwriting errors. This demonstrates the potential of NLP to solve real-world language understanding problems in medical documents.

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd nome-do-projeto
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **(Optional) Populate the sample database:**
   ```bash
   npm run populate-db
   # or
   yarn populate-db
   ```
   > The database is only for simulation and is not required to test OCR and NLP features.

4. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in your browser:**  
   [http://localhost:3000](http://localhost:3000)

## Tools Used

- **[Tesseract.js](https://tesseract.projectnaptha.com/):**  
  JavaScript OCR library. Used to extract text from images efficiently with multi-language support.

  **Usage in the project:**  
  OCR runs automatically when an image is uploaded. For manual testing, see [`src/utils/ocr.ts`](src/utils/ocr.ts).

- **[Compromise](https://compromise.cool/):**  
  JavaScript NLP library, used to identify entities, numbers, and patterns in the extracted text.

  **Usage in the project:**  
  The NLP parser is called automatically after OCR. See usage examples in [`src/utils/parser.ts`](src/utils/parser.ts).

## Project Structure

- `src/app/page.tsx` — Main page and upload interface.
- `src/utils/ocr.ts` — OCR functions with Tesseract.js.
- `src/utils/parser.ts` — Normalization and NLP functions with compromise.
- `scripts/populate-db.ts` — Script to populate the sample database (optional).

## Limitations

- Project created for technical demonstration (POC) only.
- Local and limited database, does not cover all drugs.
- Not recommended for real or production use.

Developed to demonstrate the potential of **NLP** and **OCR** in intelligent medical applications.
