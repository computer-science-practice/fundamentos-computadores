---
title: 'Tema 16. Controlador y camino de datos'
description: Resumen del tema 16 de Fundamentos de Computadores para repasar.
sidebar:
  label: '16. Controlador y camino de datos'
  order: 16
---

## Dos mitades

- [[camino-de-datos|Camino de datos]]: guarda y calcula.
- [[controlador|Controlador]]: una máquina de estados que decide qué se hace en cada ciclo.
- [[ordenes|Órdenes]]: del controlador al camino de datos. [[condiciones|Condiciones]]: al revés.

## Leerlo

- [[grafo-con-ordenes|Grafo]]: dentro del estado, las órdenes que valen 1; en las flechas, las condiciones.
- [[seguir-la-ejecucion|Ejecución]]: lo que se ordena en un estado se ve en el ciclo siguiente.
- [[condicion-con-el-valor-de-antes|Condiciones]]: se miran con los valores de antes del flanco.

## Construirlo

- [[tabla-de-ordenes|Tabla de órdenes]]: la salida del controlador, por estados.
- [[compartir-un-bloque|Compartir]]: un multiplexor delante del sumador; en el mismo ciclo no se puede.
- [[disenar-las-dos-mitades|Pasos]]: qué guardar, qué operar, qué preguntar, grafo y prueba.
- [[camino-de-la-media|Ejemplo]]: la media de cuatro temperaturas.
