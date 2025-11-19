
export const parseWordDocument = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!window.mammoth) {
      reject(new Error("Mammoth library not loaded. Please refresh the page."));
      return;
    }

    const reader = new FileReader();
    
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        if (!arrayBuffer) {
          reject(new Error("Failed to read file"));
          return;
        }

        const result = await window.mammoth.convertToHtml({ arrayBuffer });
        if (typeof result.value === 'string') {
          resolve(result.value);
        } else {
          reject(new Error("Could not extract text from the document."));
        }
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
};

export const extractRawText = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!window.mammoth) {
      reject(new Error("Mammoth library not loaded. Please refresh the page."));
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        const result = await window.mammoth.extractRawText({ arrayBuffer });
        resolve(result.value);
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsArrayBuffer(file);
  });
};
