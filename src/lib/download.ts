/**
 * Downloads the QR code from the preview container as PNG or SVG.
 */
export async function downloadQR(
  containerId: string,
  filename: string,
  format: "png" | "svg" = "png",
  exportSize: number = 1024,
): Promise<void> {
  const container = document.getElementById(containerId);
  if (!container) return;

  const svgEl = container.querySelector("svg");
  if (!svgEl) return;

  const clonedSvg = svgEl.cloneNode(true) as SVGSVGElement;

  // Ensure width/height attributes exist for proper rendering
  const viewBox = svgEl.getAttribute("viewBox");
  if (viewBox) {
    const [, , w, h] = viewBox.split(" ").map(Number);
    const ratio = h / w;
    clonedSvg.setAttribute("width", String(exportSize));
    clonedSvg.setAttribute("height", String(Math.round(exportSize * ratio)));
  }

  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });

  if (format === "svg") {
    triggerDownload(URL.createObjectURL(svgBlob), `${filename}.svg`);
    return;
  }

  // PNG export at 4x resolution for crisp output
  // const scale = 4;
  const canvas = document.createElement("canvas");
  canvas.width = exportSize;
  const vb = svgEl.viewBox.baseVal;
  const ratio = vb.height / vb.width;
  canvas.height = Math.round(exportSize * ratio);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const img = new Image();

  img.onload = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pngUrl = canvas.toDataURL("image/png");
    triggerDownload(pngUrl, `${filename}.png`);
  };

  img.src =
    "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
}
function triggerDownload(url: string, filename: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
