"""Vectoriza las referencias JPEG conservando contornos y degradados del símbolo.

Dependencias: pillow numpy scipy vtracer. Ejecutar desde esta carpeta.
"""
from pathlib import Path
import tempfile
import xml.etree.ElementTree as ET
import sys

import numpy as np
from PIL import Image
from scipy import ndimage
import vtracer

if '--contornos' in sys.argv:
    try:
        from skimage.measure import find_contours, approximate_polygon
    except ImportError:
        sys.path.insert(0, str(Path(__file__).resolve().parents[4] / 'output/vectorizacion-orbita/python-deps'))
        from skimage.measure import find_contours, approximate_polygon

ROOT = Path(__file__).resolve().parent
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)


def vectorizar(nombre):
    imagen = np.asarray(Image.open(ROOT / 'originales' / f'{nombre}.jpg').convert('RGB'))
    h, w, _ = imagen.shape
    # Umbral intermedio sobre el borde suavizado del JPEG. Elimina ruido blanco.
    mascara = (imagen.min(axis=2) < 180) & (imagen.max(axis=2).astype(int) - imagen.min(axis=2) > 35)
    etiquetas, total = ndimage.label(mascara)
    svg = ET.Element(f'{{{NS}}}svg', {'viewBox': f'0 0 {w} {h}', 'width': str(w), 'height': str(h), 'role': 'img', 'aria-labelledby': 'titulo'})
    ET.SubElement(svg, f'{{{NS}}}title', {'id': 'titulo'}).text = 'Órbita Digital — Empresas Creativas de Osorno'
    ET.SubElement(svg, f'{{{NS}}}desc').text = 'Vectorización de la referencia proporcionada. Fondo transparente; letras convertidas en trazados.'
    defs = ET.SubElement(svg, f'{{{NS}}}defs')
    simbolo = ET.SubElement(svg, f'{{{NS}}}g', {'id': 'simbolo'})
    letras = ET.SubElement(svg, f'{{{NS}}}g', {'id': 'letras'})
    contornos = 0
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for n, caja in enumerate(ndimage.find_objects(etiquetas), start=1):
            if caja is None:
                continue
            ys, xs = caja
            region = etiquetas[caja] == n
            if region.sum() < 5:
                continue
            x, y = xs.start, ys.start
            ancho, alto = xs.stop-x, ys.stop-y
            icono = x < 260 if nombre.endswith('horizontal') else y < 1000
            interior = ndimage.binary_erosion(region, iterations=2)
            if not interior.any():
                interior = region
            pixeles = imagen[caja][interior]
            color = np.median(pixeles, axis=0)
            # Recuperar los colores de cada imagen, sin imponer una paleta aproximada.
            relleno = '#%02x%02x%02x' % tuple(np.rint(color).astype(int))
            colores_fila = np.tile(color, (alto, 1))
            if icono:
                # Estimar el degradado real con muestras alejadas de los bordes JPEG.
                filas, muestras = [], []
                for fila in range(alto):
                    if interior[fila].sum() >= 3:
                        filas.append(fila + .5)
                        muestras.append(np.median(imagen[caja][fila][interior[fila]], axis=0))
                if len(filas) > 2:
                    coef = np.polyfit(np.asarray(filas), np.asarray(muestras), 1)
                    colores_fila = np.clip(np.arange(alto)[:, None] * coef[0] + coef[1], 0, 255)
                    extremos = np.clip(np.asarray([[0], [alto]]) * coef[0] + coef[1], 0, 255)
                else:
                    extremos = np.tile(color, (2, 1))
                gid = f'degradado-{n}'
                grad = ET.SubElement(defs, f'{{{NS}}}linearGradient', {'id': gid, 'x1': '0', 'y1': '0', 'x2': '0', 'y2': '1', 'gradientUnits': 'objectBoundingBox'})
                for offset, extremo in zip(('0', '1'), extremos):
                    ET.SubElement(grad, f'{{{NS}}}stop', {'offset': offset, 'stop-color': '#%02x%02x%02x' % tuple(np.rint(extremo).astype(int))})
                relleno = f'url(#{gid})'
            # Inferir cobertura subpíxel frente al fondo blanco y trazar a 4×.
            # Evita engordar letras y redondear esquinas por el umbral anterior.
            pad = 4
            local = np.full((alto+pad*2, ancho+pad*2, 3), 255., dtype=float)
            y0, y1, x0, x1 = max(0,y-pad), min(h,y+alto+pad), max(0,x-pad), min(w,x+ancho+pad)
            local[y0-y+pad:y1-y+pad, x0-x+pad:x1-x+pad] = imagen[y0:y1,x0:x1]
            fg = np.pad(colores_fila, ((pad,pad),(0,0)), mode='edge')[:, None, :]
            direccion = 255-fg
            alfa = np.clip(((255-local)*direccion).sum(axis=2)/(direccion**2).sum(axis=2),0,1)
            propia = np.pad(ndimage.binary_dilation(region, iterations=2), pad)
            alfa *= propia
            if '--contornos' in sys.argv:
                grupo = ET.SubElement(simbolo if icono else letras, f'{{{NS}}}g', {'transform': f'translate({x-pad} {y-pad})', 'fill': relleno})
                curvas = find_contours(alfa, .5)
                partes = []
                for curva in curvas:
                    puntos = approximate_polygon(curva, tolerance=.045)
                    if len(puntos) < 4:
                        continue
                    partes.append('M ' + ' L '.join(f'{px+.5:.3f},{py+.5:.3f}' for py,px in puntos) + ' Z')
                ET.SubElement(grupo, f'{{{NS}}}path', {'d': ' '.join(partes), 'fill-rule': 'evenodd'})
                contornos += 1
                continue
            ampliada = ndimage.zoom(alfa, 4, order=3, grid_mode=True, mode='nearest')
            raster = np.where(ampliada >= .5, 0, 255).astype(np.uint8)
            entrada, salida = tmp/'mask.png', tmp/'trace.svg'
            Image.fromarray(raster).save(entrada)
            vtracer.convert_image_to_svg_py(str(entrada), str(salida), colormode='binary', mode='spline', filter_speckle=0, corner_threshold=60, length_threshold=3.5, splice_threshold=45, path_precision=4)
            grupo = ET.SubElement(simbolo if icono else letras, f'{{{NS}}}g', {'transform': f'translate({x-pad} {y-pad}) scale(0.25)', 'fill': relleno})
            for trazo in ET.parse(salida).getroot():
                if trazo.tag.endswith('path'):
                    trazo.attrib.pop('fill', None)
                    grupo.append(trazo)
                    contornos += 1
    ET.indent(svg)
    destino = ROOT/f'{nombre}.svg'
    ET.ElementTree(svg).write(destino, encoding='utf-8', xml_declaration=True)
    print(f'{destino.name}: {contornos} trazados; {w} × {h}; sin imágenes incrustadas')


if __name__ == '__main__':
    vectorizar('orbita-digital-horizontal')
    vectorizar('orbita-digital-vertical')
