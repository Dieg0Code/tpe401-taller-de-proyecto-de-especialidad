# Órbita Digital — versiones SVG

Vectorización de las dos imágenes proporcionadas por Diego Obando para el proyecto de Felipe. Conserva las composiciones horizontal y vertical, sus márgenes, el símbolo orbital, los textos y la combinación de morado y azul.

- [Logo horizontal](orbita-digital-horizontal.svg).
- [Logo vertical](orbita-digital-vertical.svg).

Los SVG tienen fondo transparente. Tanto el símbolo como las letras son trazados vectoriales; no contienen JPEG incrustado ni requieren fuentes instaladas. Los degradados del símbolo se reconstruyeron como degradados SVG. Al partir de JPEG, los contornos y colores son una aproximación a las imágenes recibidas, no una exportación del archivo de diseño original. La conversión no establece una aprobación institucional de la marca.

## Referencias y reproducción

Las imágenes originales se conservan en `originales/`. Para regenerar los SVG:

```powershell
python -m pip install pillow numpy scipy vtracer scikit-image
python vectorizar.py --contornos
```

`vectorizar.py` separa las formas, traza sus contornos, unifica los colores del texto y aplica degradados al símbolo. Se comprobaron la estructura XML, la ausencia de imágenes incrustadas y la apariencia mediante renderizado de ambos SVG.

## Repaso de fidelidad

Se refinó la vectorización tomando los colores del interior de cada forma, ajustando los degradados a las muestras de cada referencia y recuperando los bordes mediante cobertura subpíxel y trazado a cuatro veces el tamaño original. Se mantienen las dimensiones y posiciones de las imágenes recibidas.

En la comparación al tamaño original, sobre las zonas de marca del JPEG (mínimo de canal inferior a 240), el error absoluto medio RGB bajó de 14,790 a 6,335 en la versión horizontal y de 8,223 a 3,704 en la vertical, en una escala de canal de 0 a 255. Se renderizaron los SVG sobre blanco con ImageMagick. Esta medida incluye ruido y compresión del JPEG; no equivale a una garantía de identidad con el archivo de diseño original. Los archivos SVG siguen siendo exclusivamente vectoriales y transparentes.

En una segunda revisión se sustituyó el suavizado de curvas por contornos subpíxel con tolerancia de simplificación de 0,045 píxeles. Esto conserva mejor las esquinas y las formas de las letras del JPEG. El error de la misma comparación volvió a bajar a 4,991 en horizontal y 2,991 en vertical. Los SVG finales corresponden al modo `--contornos`; el modo sin argumentos conserva el trazado suavizado alternativo. Se verificaron visualmente ambas composiciones renderizadas, sus dimensiones y la ausencia de elementos raster y fuentes externas.
