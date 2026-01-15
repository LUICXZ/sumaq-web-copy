"use client";
import { useState } from "react";
import { Proyecto } from "./data";
import styles from "./Proyectos.module.css";


type Props = {
  proyecto: Proyecto;
  onClose: () => void;
};


export default function ProyectoModal({ proyecto, onClose }: Props) {
  const [imagenActiva, setImagenActiva] = useState(proyecto.imagenes[0]);


  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>


        <div className={styles.modalGrid}>
          <div>
            <img
              src={imagenActiva}
              className={styles.imagenPrincipal}
              alt={proyecto.nombre}
            />


            <div className={styles.miniaturas}>
              {proyecto.imagenes.map((img, i) => (
                <img
  key={i}
  src={img}
  alt={`Vista ${i + 1} del proyecto ${proyecto.nombre}`}
  onClick={() => setImagenActiva(img)}
  className={imagenActiva === img ? styles.activa : ""}
/>


              ))}
            </div>
          </div>


          <div className={styles.info}>
            <span className={styles.ubicacion}>
              {proyecto.ubicacion}
            </span>
            <h2>{proyecto.nombre}</h2>
            <p>{proyecto.descripcion}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
