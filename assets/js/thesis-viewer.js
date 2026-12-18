// Renders a PDF onto canvases with PDF.js, so there is no viewer toolbar or download button.
import * as pdfjsLib from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";

const container = document.getElementById("thesis-viewer");
const status = document.getElementById("thesis-status");

container.addEventListener("contextmenu", (event) => event.preventDefault());

async function render() {
  const pdf = await pdfjsLib.getDocument(container.dataset.src).promise;
  const scale = Math.min(2, (container.clientWidth * window.devicePixelRatio) / 612);
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.className = "thesis-page";
    container.appendChild(canvas);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    if (n === 1) status.hidden = true;
  }
}

render().catch(() => {
  status.hidden = false;
  status.textContent = "The thesis could not be loaded. Please try again later.";
});
