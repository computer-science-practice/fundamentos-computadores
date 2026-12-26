---
title: 'Topic 6. Text, images, sound and other codes'
description: Summary of Computer Fundamentals topic 6 for revision.
sidebar:
  label: '6. Text, images, sound and other codes'
  order: 6
---

## Text

- [[codigo-de-caracteres|Character code]]: a table from letter to number. You have to read with the same one it was written with.
- [[ascii|ASCII]]: 7 bits, 128 characters. `0` = 48, `A` = 65, `a` = 97. From upper to lower case, 32.
- [[unicode|Unicode]]: one table for all writing systems. [[utf-8|UTF-8]] stores it with 1 to 4 bytes; ASCII, with 1.

## Images and sound

- [[imagen-en-bits|Image]]: pixels. With b bits per pixel, 2ᵇ colours; RGB uses 24.
- [[tamano-de-una-imagen|Size]]: width × height × bits per pixel.
- [[sonido-en-bits|Sound]]: samples per second (more than twice the frequency you want to keep) and bits per sample.
- [[tamano-de-un-sonido|Size]]: rate × bits × channels × seconds.
- [[compresion|Compression]]: lossless (ZIP, PNG) or lossy (JPEG, MP3).

## Other codes

- [[bcd|BCD]]: each decimal digit, 4 bits. 93 → 1001 0011.
- [[codigo-gray|Gray]]: from one number to the next a single bit changes. 00, 01, 11, 10.
- [[bit-de-paridad|Parity]]: one more bit so that the number of ones is even (or odd). It detects an error in one bit; in two, it does not.
