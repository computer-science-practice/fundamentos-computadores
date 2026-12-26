# Fundamentos de Computadores

Asignatura de Fundamentos de Computadores de **Computer Science Practice**, un proyecto con material
de refuerzo para el Grado en Ingeniería Informática. Explica cómo funciona un computador por dentro,
de los bits a un procesador sencillo que se programa en la página. El contenido sigue los planes de
estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/fundamentos-computadores/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con circuitos, mapas, cronogramas y grafos. |
| Conceptos | Una ficha por concepto. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 100 por tema (60 en cuatro de ellos), de tres niveles, con pistas y corrección al momento, y un examen por tema. Se escriben números, funciones, tablas y programas. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Simulador | Un procesador inventado para escribir programas y ver cómo se ejecutan, paso a paso. |
| Tablas | Potencias de 2, hexadecimal, ASCII, leyes de Boole, puertas e instrucciones. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veinte temas en cinco bloques:

**Representar la información**

1. [Qué es un computador](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-1/)
2. [Sistemas de numeración y cambios de base](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-2/)
3. [Números naturales en binario](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-3/)
4. [Números enteros](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-4/)
5. [Números con decimales: coma fija y coma flotante](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-5/)
6. [Texto, imagen, sonido y otros códigos](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-6/)

**Circuitos combinacionales**

7. [Álgebra de Boole y funciones lógicas](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-7/)
8. [Puertas lógicas](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-8/)
9. [Simplificar con mapas de Karnaugh](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-9/)
10. [Bloques que eligen y codifican](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-10/)
11. [Bloques que calculan](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-11/)

**Circuitos secuenciales**

12. [Memoria y reloj: los biestables](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-12/)
13. [Registros, contadores y memoria RAM](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-13/)
14. [Grafos de estados](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-14/)
15. [Del grafo al circuito](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-15/)

**De los circuitos al procesador**

16. [Controlador y camino de datos](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-16/)
17. [Algoritmos hechos circuito](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-17/)

**El computador**

18. [Un procesador sencillo](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-18/)
19. [Programar en lenguaje máquina y ensamblador](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-19/)
20. [Cómo se mejora un computador](https://computer-science-practice.github.io/fundamentos-computadores/temario/tema-20/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
src/content/diagramas/   ← figuras del temario
astro.config.mjs         ← configuración de la asignatura
```

Los circuitos, los mapas, los cronogramas y los grafos se dibujan al compilar, a partir de los
archivos de `src/content/diagramas/` y de los ejercicios. La configuración común, el encabezado, el
pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
