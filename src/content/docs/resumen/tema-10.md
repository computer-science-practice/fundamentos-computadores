---
title: 'Tema 10. Bloques que eligen y codifican'
description: Resumen del tema 10 de Fundamentos de Computadores para repasar.
sidebar:
  label: '10. Bloques que eligen y codifican'
  order: 10
---

- [[bus|Bus]]: varios cables que llevan juntos un dato.

## Elegir

- [[multiplexor|Multiplexor]]: la selección dice qué entrada pasa. Con n bits, 2ⁿ entradas. f = s'a + sb.
- [[multiplexor-de-buses|Con buses]]: pasa un dato entero.
- [[funcion-con-multiplexor|Función con MUX]]: en cada entrada, 0, 1, c o c'.

## Cambiar de código

- [[descodificador|Descodificador]]: de número a una salida encendida. Con [[entrada-de-habilitacion|E]] = 0, ninguna.
- [[funcion-con-descodificador|Función con descodificador]]: un OR de sus mintérminos.
- [[codificador|Codificador]]: de una entrada encendida a su número.
- [[codificador-con-prioridad|Con prioridad]]: el de la más alta; v dice si hay alguna.

## Guardar la tabla

- [[memoria-rom|ROM]]: dirección → dato. No cambia ni se borra.
- [[tamano-de-una-rom|Tamaño]]: 2ⁿ palabras × m bits.
- [[funcion-con-rom|Funciones con ROM]]: la tabla de verdad, tal cual.
