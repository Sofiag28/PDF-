import { useEffect, useState } from "react";
import jsPDF from "jspdf";

export default function PostulanteCard({ id }) {
  const [postulante, setPostulante] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/postulante/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener postulante");
        return res.json();
      })
      .then((data) => setPostulante(data))
      .catch((err) => console.error("Error al obtener postulante:", err));
  }, [id]);

  const downloadPDF = () => {
    if (!postulante) return;

    const doc = new jsPDF();

    // 🔹 Encabezado morado
    doc.setFillColor(102, 51, 153); // morado Laika
    doc.rect(0, 0, 210, 25, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Ficha de Postulación", 105, 17, { align: "center" });

    // 🔹 Mensaje de bienvenida
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);
    doc.text(
      `Bienvenido, estimado ${postulante.nombre} ${postulante.apellido}.`,
      105,
      35,
      { align: "center" }
    );
    doc.text(
      "Nos complace presentarte tu ficha de postulación a la vacante.",
      105,
      42,
      { align: "center" }
    );

    // 🔹 Sección de datos del postulante (bloques)
    doc.setFont("helvetica", "bold");
    doc.setTextColor(102, 51, 153);
    doc.setFontSize(12);

    const info = [
      { label: "Nombre", value: `${postulante.nombre} ${postulante.apellido}` },
      { label: "Identificación", value: postulante.identificacion },
      { label: "Vacante", value: postulante.vacante },
      { label: "Salario", value: `$${postulante.salario.toLocaleString("es-CO")}` },
    ];

    let y = 55; // ajustado para dejar espacio al mensaje
    const boxHeight = 12;
    info.forEach((item) => {
      doc.setFillColor(230, 230, 250); // lavanda claro
      doc.rect(15, y - 8, 180, boxHeight, "F");

      doc.text(`${item.label}:`, 20, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(50, 50, 50);
      doc.text(item.value.toString(), 70, y);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(102, 51, 153);
      y += boxHeight + 5;
    });

    // 🔹 Pie de página
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("Documento generado automáticamente por Laika", 105, 285, { align: "center" });

    // Guardar PDF
    doc.save(`postulante_${postulante.nombre}.pdf`);
  };

  if (!postulante)
    return <p className="text-center text-gray-500 mt-10">Cargando datos...</p>;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 border border-gray-200 text-center">
      <h1 className="text-2xl font-bold text-purple-700 mb-4">Ficha del Postulante</h1>
      <p className="text-lg font-semibold">{postulante.nombre} {postulante.apellido}</p>
      <p className="text-gray-600">ID: {postulante.identificacion}</p>
      <p className="mt-2"><strong>Vacante:</strong> {postulante.vacante}</p>
      <p><strong>Salario:</strong> ${postulante.salario.toLocaleString("es-CO")}</p>

      <button
        onClick={downloadPDF}
        className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg transition-all duration-200"
      >
        Descargar PDF
      </button>
    </div>
  );
}
