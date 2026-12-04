# 🎄 Calendario de Adviento

Un calendario de adviento para el celular: 24 puertitas, una nueva cada día de diciembre.
El 24 es el día especial (Nochebuena + cumpleaños) 🎂 con confeti.

## Personalizar

Todo el contenido está en **`mensajes.js`**: nombre, firma y el mensaje de cada día
(título, texto, foto opcional y enlace opcional, p. ej. una canción de Spotify).
Las fotos se suben a la carpeta `fotos/` y se ponen como `foto: "fotos/dia4.jpg"`.

## Probar sin esperar

Agrega `?fecha=AAAA-MM-DD` al final de la URL para simular un día:

- `…/?fecha=2026-12-10` → como si fuera el 10 de diciembre
- `…/?fecha=2026-12-24` → el día del cumpleaños

En modo prueba no se guarda qué puertas se abrieron, así que no le arruinas nada a ella.

## Cómo funciona

- Las puertas se desbloquean según la fecha del celular de ella (a medianoche).
- Las puertas abiertas se recuerdan en ese celular.
- Desde Safari/Chrome puede usar "Agregar a pantalla de inicio" y queda como una app.

## Publicar en GitHub Pages

Settings → Pages → *Deploy from a branch* → elige la rama y la carpeta `/ (root)`.
