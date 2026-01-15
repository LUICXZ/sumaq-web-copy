export type Proyecto = {
  nombre: string;
  ubicacion: string;
  descripcion: string;
  imagenes: string[];
};


export const proyectos: Proyecto[] = [
  {
    nombre: "Lotes San Clemente",
    ubicacion: "San Vicente – Cañete",
    descripcion:
      "Proyecto de lotes urbanos ubicado en una zona estratégica, con acceso rápido, servicios básicos y excelente proyección inmobiliaria.",
    imagenes: [
      "/principal.jpg",
      "/principal2.jpg",
      "/principal3.jpg",
    ],
  },
  {
    nombre: "Lotes San Vicente",
    ubicacion: "San Vicente – Cañete",
    descripcion:
      "Desarrollo inmobiliario pensado para familias e inversionistas, con lotes independizados y entorno residencial.",
    imagenes: ["/principal.jpg", "/principal2.jpg", "/principal3.jpg"],
  },


  // 🔹 NUEVOS PROYECTOS


  {
    nombre: "Residencial Los Álamos",
    ubicacion: "Imperial – Cañete",
    descripcion:
      "Conjunto residencial moderno con lotes habilitados, áreas verdes y servicios completos, ideal para vivienda familiar.",
    imagenes: [
      "/principal.jpg",
      "/adc81c84-c5ea-422d-ab4f-9b8157a8e890.jpg",
      "/image.jpg",
    ],
  },
  {
    nombre: "Urbanización Vista Mar",
    ubicacion: "Cerro Azul – Cañete",
    descripcion:
      "Proyecto exclusivo cerca al mar, diseñado para quienes buscan invertir o construir su casa de descanso.",
    imagenes: [
      "/image.jpg",
      "/principal.jpg",
      "/adc81c84-c5ea-422d-ab4f-9b8157a8e890.jpg",
    ],
  },
  {
    nombre: "Lotes Campestres El Valle",
    ubicacion: "Lunahuaná – Cañete",
    descripcion:
      "Terrenos campestres rodeados de naturaleza, perfectos para casas de campo y turismo ecológico.",
    imagenes: [
      "/principal.jpg",
      "/image.jpg",
      "/principal.jpg",
    ],
  },
  {
    nombre: "Residencial San Andrés",
    ubicacion: "San Andrés – Cañete",
    descripcion:
      "Proyecto urbano con lotes titulados, pistas, veredas y servicios listos para construir.",
    imagenes: [
      "/adc81c84-c5ea-422d-ab4f-9b8157a8e890.jpg",
      "/principal.jpg",
      "/image.jpg",
    ],
  },
];
