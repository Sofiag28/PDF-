import React from "react";

export default function DownloadPDFButton({ identificacion, nombre, apellido }) {
  const handleDownload = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/generate-pdf/1`);

      if (!response.ok) throw new Error("Error al generar el PDF");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${nombre}_${apellido}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo descargar el PDF");
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all"
    >
      Descargar PDF
    </button>
  );
}
