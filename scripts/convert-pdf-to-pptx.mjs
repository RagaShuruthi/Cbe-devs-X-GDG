import fs from 'node:fs';
import path from 'node:path';
import * as mupdf from 'mupdf';
import PptxGenJS from 'pptxgenjs';

const pdfPath = path.resolve('public/presentations/ai-agents-from-architecture-to-deployment.pdf');
const slidesDir = path.resolve('public/presentations/slides');
const pptxOutPath = path.resolve('public/presentations/ai-agents-from-architecture-to-deployment.pptx');

fs.mkdirSync(slidesDir, { recursive: true });

async function main() {
  const pdfBuffer = fs.readFileSync(pdfPath);
  const doc = mupdf.Document.openDocument(pdfBuffer, 'application/pdf');
  const pageCount = doc.countPages();

  console.log(`Converting ${pageCount} PDF pages to PNG + PPTX...`);

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'CBE DEVS × GDG';
  pptx.company = 'CBE DEVS × Google Developer Groups';
  pptx.title = 'AI Agents: From Architecture to Deployment';

  for (let i = 0; i < pageCount; i++) {
    const page = doc.loadPage(i);
    const pixmap = page.toPixmap(
      mupdf.Matrix.scale(2, 2),
      mupdf.ColorSpace.DeviceRGB,
      false,
      true
    );
    const pngBytes = pixmap.asPNG();
    const slideNum = String(i + 1).padStart(2, '0');
    const pngFile = path.join(slidesDir, `slide-${slideNum}.png`);
    fs.writeFileSync(pngFile, pngBytes);

    const slide = pptx.addSlide();
    slide.addImage({
      path: pngFile,
      x: 0,
      y: 0,
      w: 13.333,
      h: 7.5,
    });
  }

  await pptx.writeFile({ fileName: pptxOutPath });
  console.log(`Successfully created ${pptxOutPath} with ${pageCount} exact PDF slides.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
