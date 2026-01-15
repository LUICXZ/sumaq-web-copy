"use client";
import { Proyecto } from "./data";
import styles from "./Proyectos.module.css";


type Props = {
  proyecto: Proyecto;
  onClick: () => void;
};


export default function ProyectoCard({ proyecto, onClick }: Props) {
  return (
    <div className={styles.card} onClick={onClick}>
      <img src={proyecto.imagenes[0]} alt={proyecto.nombre} />
      <div className={styles.overlay}>
        <span>{proyecto.ubicacion}</span>
        <h2>{proyecto.nombre}</h2>
      </div>
    </div>
  );
}
