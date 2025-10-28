import React, { useEffect, useState } from "react";
import DownloadPDFButton from "./DownloadPDFButton";

export default function PostulantesList() {
  const [postulantes, setPostulantes] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/postulantes/")
      .then((res) => res.json())
      .then((data) => setPostulantes(data))
      .catch((err) => console.error("Error al cargar postulantes:", err));
  }, []);

  if (!postulantes.length)
    return <p className="text-center mt-10">No hay postulantes registrados aún.</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center mb-6">📋 Lista de Postulantes</h1>

      {postulantes.map((p) => (
        <div
          key={p.identificacion}
          className="p-4 border rounded-xl shadow bg-white flex justify-between items-center"
        >
          <div>
            <p><b>Nombre:</b> {p.nombre} {p.apellido}</p>
            <p><b>Identificación:</b> {p.identificacion}</p>
            <p><b>Vacante:</b> {p.vacante}</p>
            <p><b>Salario:</b> ${p.salario}</p>
          </div>
          <DownloadPDFButton
            identificacion={p.identificacion}
            nombre={p.nombre}
            apellido={p.apellido}
          />
        </div>
      ))}
    </div>
  );
}
