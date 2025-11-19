
export const generatePdf = async (elementId: string, fileName: string) => {
  if (!window.html2pdf) {
    throw new Error("PDF generation library not loaded. Please refresh the page.");
  }

  const element = document.getElementById(elementId);
  if (!element) throw new Error("Element not found");

  const opt = {
    margin:       [10, 10, 10, 10], // top, left, bottom, right
    filename:     fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true, logging: false },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  await window.html2pdf().set(opt).from(element).save();
};
