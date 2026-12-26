---
title: Fundamentos de Computadores
description: Material de refuerzo para entender cómo funciona un computador por dentro (números en binario, álgebra de Boole, circuitos combinacionales y secuenciales y un procesador sencillo) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Un computador solo sabe hacer una cosa: combinar ceros y unos, muy deprisa. Con eso suma, guarda una foto, espera a que pulses una tecla
y decide qué hacer después. Esta asignatura explica cómo, desde un solo bit hasta un procesador completo.

El camino tiene cinco partes: **representar** números y textos con ceros y unos; los **circuitos combinacionales**, que calculan; los
**circuitos secuenciales**, que además recuerdan; cómo se juntan los dos para **seguir un algoritmo**, y el **computador**, con un procesador
pequeño que se programa en la propia página.

Un mismo ejemplo recorre los temas: un invernadero automático que mide la temperatura, abre las ventanas y riega solo. No hace falta saber
nada antes: basta con sumar, restar, multiplicar y dividir. Si ya conoces la [lógica de
enunciados](https://computer-science-practice.github.io/logica/), el tema 7 te sonará.

Según la universidad, esta materia tiene otros nombres, como "Estructura de Computadores", "Tecnología de Computadores" o "Sistemas
Digitales", o se reparte entre varias asignaturas. El contenido también puede variar: compáralo con la guía docente de la tuya.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos resueltos y dibujos de los circuitos.
- **Conceptos**: una ficha por definición, regla o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: entre 60 y 100 por tema, de nivel fácil, medio y difícil, con pistas y corrección al momento. Escribes
  números y funciones, completas tablas, mapas y cronogramas, y programas el procesador. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Simulador](simulador/)**: el procesador de los temas 18 y 19, para escribir programas y ver cómo se ejecutan, paso a paso.
- **[Tablas](tablas/)**: potencias de 2, hexadecimal, ASCII, leyes de Boole, puertas e instrucciones.
- **[Recursos](recursos/)**: vídeos, libros abiertos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Representar la información

1. [Qué es un computador](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Sistemas de numeración y cambios de base](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Números naturales en binario](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Números enteros](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Números con decimales: coma fija y coma flotante](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)
6. [Texto, imagen, sonido y otros códigos](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)

### Circuitos combinacionales

7. [Álgebra de Boole y funciones lógicas](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Puertas lógicas](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Simplificar con mapas de Karnaugh](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)
10. [Bloques que eligen y codifican](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Bloques que calculan](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)

### Circuitos secuenciales

12. [Memoria y reloj: los biestables](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [Registros, contadores y memoria RAM](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Grafos de estados](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Del grafo al circuito](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)

### De los circuitos al procesador

16. [Controlador y camino de datos](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)
17. [Algoritmos hechos circuito](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)

### El computador

18. [Un procesador sencillo](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)
19. [Programar en lenguaje máquina y ensamblador](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)
20. [Cómo se mejora un computador](temario/tema-20/) · [resumen](resumen/tema-20/) · [ejercicios](ejercicios/tema-20/) · [examen](ejercicios/tema-20/examen/)

