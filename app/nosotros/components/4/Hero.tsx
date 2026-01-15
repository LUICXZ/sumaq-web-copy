"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// IMPORTACIÓN DEL HERO (Ajusta el nombre real del archivo .jpg)
import imgHeroPrincipal from "@/app/nosotros/img/tu-hero.png";
import imgLogo from "@/app/nosotros/img/logo.png";

export default function Hero() {
  return (
    <section className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden bg-black mb-8">
      <Image
        src={imgHeroPrincipal}
        alt="Sumaq Hero"
        fill
        priority
        className="object-cover opacity-80"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 mb-8 cursor-pointer"
      >
        <Image
          src={imgLogo}
          alt="Sumaq Logo"
          width={220}
          height={220}
          className="object-contain"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 text-center text-white px-8"
      ></motion.div>
    </section>
  );
}
