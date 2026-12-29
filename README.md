# Componentes web de Marine Connection

Archivos compilados que usa el sitio www.marineconnection.cl (Wix Studio). Este repo es público
solo para que [jsDelivr](https://www.jsdelivr.com/) los sirva por HTTPS; **no se edita a mano**.

El código fuente, los datos y la documentación están en el repo privado
`PauloHallerMC/MC-website-WixStudio`, donde cada cambio se revisa en un PR. Desde ahí se compila y
se publica aquí una versión nueva, con su etiqueta `vX.Y.Z`.

## Contenido

| Archivo | Qué es |
|---|---|
| `rov-descent/mc-rov-descent.js` | Elemento personalizado `<mc-rov-descent>`: hero 3D con el descenso submarino |
| `rov-descent/maullin.glb` | Modelo 3D del Maullín, optimizado para la web (cámara 4K y oclusión en los flotadores) |
| `rov-descent/patagonia-mk2.glb` | Modelo 3D del Patagonia MK2, optimizado para la web |
| `rov-descent/fondo-oceano.webp` | Fondo submarino de la hero |
| `rov-descent/superficie/` | Escena de la portada (atributo `surface-media`): el volcán Osorno sobre el lago, en capas a la resolución nativa del video (3768 px): `volcan.webp` (sin nubes), `nube-1.webp` y `nube-2.webp` (con transparencia), la sombra del cúmulo en `sombra-1.webp` y `sombra-1-neblina.webp` (viajan con su nube) recortada por la silueta del monte (`monte.webp`), y el lago en `lago-av1.mp4` (AV1), `lago-hevc.mp4` (HEVC) y `lago.mp4` (H.264) con su imagen `lago.webp` (`-m`: a la mitad, para ahorrar datos); medidas en `medidas.json` |
| `cifras/mc-cifras.js` | Sección Cifras de Inicio: elementos `<mc-mapa-chile>` (mapa de Chile en puntos con regiones y sedes) y `<mc-puntos>` (puntos de «7 de cada 10») |
| `cifras/cifras-rov-mk2.webp`, `cifras-rov-mk2-v2.webp` | Render del Patagonia MK2 de la tarjeta «+100 ROV», con el borde izquierdo difuminado (v2: la sombra también se desvanece abajo y a la derecha). Se importa al Media Manager de Wix desde aquí |
| `terreno/` | Sección Terreno de Inicio: clips de las tarjetas (`terreno-salmonicultura.mp4`, `terreno-puertos.mp4`, `terreno-mineria.mp4`; 1920 × 1080, sin audio, cortados del video de MC) y el ícono `play-circulo.svg` del botón «Ver en acción». Se importan al Media Manager de Wix desde aquí |
| `clientes/mc-clientes.js` | Sección Clientes y testimonios de Inicio: elemento `<mc-clientes>` (citas y clientes en tarjetas de vidrio, carrusel y fila de logos; la forma depende de cuántos hay). Los datos se los entrega el código de Velo de Inicio desde el CMS |
| `comparador/mc-comparador.js` | Comparador de la página Equipos: elemento `<mc-comparador>` (modos de 2, 3 u 8 columnas y los marcados, tabla con un menú por columna, diferencias con el equipo de referencia y el equipo nuevo destacado en «Ver los 8»). Los datos se los entrega el código de Velo de Equipos desde el CMS |
| `caso-completo/mc-caso-completo.js` | Caso completo de En terreno, en la ficha de cada equipo: elemento `<mc-caso-completo>` (ventana con el visor de fotos y video del caso y su texto; se abre al hacer clic en una tarjeta). El caso se lo entrega el código de Velo de la ficha desde el CMS |
| `clientes/clientes-fondo.jpg` | Fondo de la sección: foto del dron (dji5) con la saturación al 50 % y el velo Celeste al 27 %. Se importa al Media Manager de Wix desde aquí |
| `medios/` | Imágenes que se importan al Media Manager de Wix desde aquí: fotos del catálogo (`equipos-catalogo/`), cabecera de Equipos (`equipos-cabecera/`), render del aviso (`equipos-aviso/`) y la ficha del Patagonia MK2 (`equipos-ficha/`: las tomas de los 4 capítulos, `patagonia-mk2-empuje.webp` a `-chasis.webp`, y las vistas de Medidas, `-planta`, `-lateral`, `-frontal` e `-iso`, a la misma escala y recortadas al equipo; `-chasis-v2` es la toma de Chasis con el piso del estudio difuminado abajo y a los lados) |
| `clientes-ejemplo/` | Marcas de ejemplo, sin marcas reales: `marca-ejemplo-1.png` a `-4.png` (símbolos de la maqueta v21, para la demo y los datos de ejemplo del CMS) y `cliente-01.png` a `-08.png` (logos de texto de la primera versión, con cintas). Se borran del CMS antes de publicar el sitio |

## Direcciones

Siempre con la versión en la dirección, para que los navegadores no usen una copia vieja:

```
https://cdn.jsdelivr.net/gh/PauloHallerMC/mc-web-components@v0.1.1/rov-descent/mc-rov-descent.js
https://cdn.jsdelivr.net/gh/PauloHallerMC/mc-web-components@v0.1.1/rov-descent/patagonia-mk2.glb
https://cdn.jsdelivr.net/gh/PauloHallerMC/mc-web-components@v0.1.1/rov-descent/fondo-oceano.webp
```

Las versiones de prueba para la versión Studio del sitio (staging) se publican sin etiqueta y se
cargan con el commit en la dirección (`@<commit>` en vez de `@vX.Y.Z`).

## Derechos

© Marine Connection. Todos los derechos reservados. Los modelos 3D y el código se publican aquí
solo para que el sitio los cargue; no se otorga licencia de uso.

Las capas de `rov-descent/superficie/` son una edición (estabilizada, con otro color, separada en capas
con Higgsfield y en bucle) de un video de Pexels, con la licencia de Pexels.
