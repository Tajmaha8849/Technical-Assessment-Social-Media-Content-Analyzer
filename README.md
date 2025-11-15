# Social Media Content Analyzer

A production-ready web application for analyzing social media content using JavaScript NLP libraries, PDF.js, and Tesseract.js. No AI APIs or ML models required.

## Features

### Document Upload
- Upload PDF files or images (JPG, PNG)
- Drag-and-drop interface
- File type and size validation (max 10MB)
- Real-time file preview

### Text Extraction
- **PDF Parsing**: Extract text from PDF documents using PDF.js
- **OCR for Images**: Extract text from images using Tesseract.js with progress tracking
- Download extracted text as .txt file

### Content Analysis
All analysis performed using pure JavaScript libraries:

#### 1. Sentiment Analysis
- Uses `sentiment` npm package
- Identifies positive, negative, or neutral sentiment
- Provides sentiment score and comparative value
- Lists positive and negative words

#### 2. Toxicity Detection
- Uses `bad-words` library
- Detects inappropriate content
- Categorizes toxicity level: none, low, moderate, high
- Lists detected toxic words

#### 3. Keyword Extraction
- Uses `compromise` and `natural` libraries
- Extracts nouns and adjectives
- Calculates TF-IDF scores
- Returns top 10 keywords with scores

#### 4. Named Entity Recognition
- Uses `compromise` built-in NER
- Extracts people, organizations, and places
- Displays up to 10 entities per category

#### 5. Text Summarization
- Rule-based extractive summarization
- Uses sentence ranking by word frequency
- Position-weighted scoring
- Returns top 3 sentences

#### 6. Hashtag Generator
- Converts keywords to hashtags
- Capitalizes words for readability
- Generates up to 15 relevant hashtags

#### 7. Content Score (0-100)
- Combines multiple metrics:
  - Sentiment score (25%)
  - Toxicity level (30%)
  - Keyword richness (25%)
  - Readability score (20%)
- Provides detailed explanation

## Tech Stack

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Vite

### Libraries
- `pdfjs-dist` - PDF text extraction
- `tesseract.js` - OCR for images
- `sentiment` - Sentiment analysis
- `bad-words` - Toxicity detection
- `compromise` - NLP and entity extraction
- `natural` - TF-IDF and text processing
- `text-readability` - Readability scoring
- `lucide-react` - Icons

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Build

```bash
npm run build
```

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

Or connect your GitHub repository to Vercel dashboard for automatic deployments.

### Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Follow the prompts

Or drag and drop the `dist` folder to Netlify dashboard.

### GitHub Pages
1. Update `vite.config.ts` to set base path
2. Run: `npm run build`
3. Deploy `dist` folder to GitHub Pages

## Project Structure

```
src/
├── components/          # React components
│   ├── FileUpload.tsx          # File upload with drag-and-drop
│   ├── ProcessingStatus.tsx    # Loading states
│   ├── ExtractedText.tsx       # Text viewer and download
│   └── AnalysisDashboard.tsx   # Results display
├── utils/               # Analysis utilities
│   ├── pdfExtractor.ts         # PDF text extraction
│   ├── ocrExtractor.ts         # Image OCR
│   ├── sentimentAnalyzer.ts    # Sentiment analysis
│   ├── toxicityDetector.ts     # Toxicity detection
│   ├── keywordExtractor.ts     # Keyword extraction
│   ├── entityExtractor.ts      # Named entity recognition
│   ├── summarizer.ts           # Text summarization
│   ├── hashtagGenerator.ts     # Hashtag generation
│   ├── contentScorer.ts        # Content scoring
│   └── analyzer.ts             # Main analysis coordinator
├── types/               # TypeScript definitions
│   ├── analysis.ts             # Analysis result types
│   ├── sentiment.d.ts          # Sentiment library types
│   └── text-readability.d.ts   # Readability library types
├── App.tsx              # Main application component
└── main.tsx            # Application entry point
```

## Usage

1. **Upload a file**: Drag and drop or click to select a PDF or image file
2. **Extract text**: The application automatically extracts text from your file
3. **Analyze content**: Click "Analyze Content" to run all analyses
4. **View results**: Review sentiment, toxicity, keywords, entities, summary, hashtags, and overall score
5. **Download**: Download the extracted text as a .txt file

## Features Not Using AI/ML

This application uses only rule-based algorithms and traditional NLP techniques:
- No OpenAI or other AI APIs
- No machine learning models
- No neural networks
- 100% JavaScript-based analysis
- All processing happens in the browser

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Build size: ~11MB (includes Tesseract.js and NLP libraries)
- Initial load: 3-5 seconds
- PDF extraction: Near-instant for text-based PDFs
- OCR processing: 5-30 seconds depending on image complexity
- Content analysis: < 1 second for typical texts

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Support

For issues or questions, please open an issue on GitHub.
