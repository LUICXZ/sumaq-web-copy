"use client";


import { useState } from "react";
import { proyectos, Proyecto } from "./data";
import ProyectoCard from "./ProyectoCard";
import ProyectoModal from "./ProyectoModal";
import styles from "./Proyectos.module.css";


export default function Proyectos() {
  const [activo, setActivo] = useState<Proyecto | null>(null);


  return (
    <div className={styles.page}>
      <h1 className={styles.titulo}>Nuestros Proyectos</h1>


      <div className={styles.grid}>
        {proyectos.map((p, i) => (
          <ProyectoCard
            key={i}
            proyecto={p}
            onClick={() => setActivo(p)}
          />
        ))}
      </div>


      {activo && (
        <ProyectoModal
          proyecto={activo}
          onClose={() => setActivo(null)}
        />
      )}
    </div>
  );
}
