# Landing "Umbral"

Landing de captación de una página, sin dependencias ni build: se abre haciendo doble clic en `index.html`.

Es una **plantilla de demostración**. La marca "Umbral", los textos, el mail y el rubro son
de relleno: no existe esa empresa. Reemplazá el contenido antes de publicarla.

## Archivos

| Archivo | Qué hay adentro |
|---|---|
| `index.html` | La estructura y todo el texto de la página |
| `styles.css` | Colores, tipografía y maquetado (variables arriba, en `:root`) |
| `app.js` | La calculadora del hero y la validación del formulario |
| `favicon.svg` | El ícono de la pestaña |

## Pendiente antes de usarla en serio

- **El formulario no envía nada.** Valida los campos, muestra el estado de envío y
  confirma en pantalla, pero ahí termina. El punto donde iría el envío real está marcado
  con un comentario en `app.js`. Para que llegue a algún lado hay que conectarlo a un
  servicio de formularios (Formspree, Netlify Forms, Google Forms) o a un backend propio.
- Cambiar textos, nombre, mail de contacto y el rubro.
- Agregar una imagen de Open Graph (`og:image`, 1200×630 px). Sin ella la tarjeta
  que arma WhatsApp o X muestra título y descripción, pero no imagen.

## La calculadora

Hace una cuenta sola, declarada en pantalla:

```
inversión mensual × (3 − ROAS actual) × 12
```

El 3 es el ROAS objetivo. Está en `app.js`, en la constante `TARGET_ROAS`.

## Decisiones de diseño

- **Paleta:** hueso `#e9ebe6`, navy `#0a1f3c`, azul `#1f4eff`, magenta `#e6007e`.
  Todos los pares de texto llegan a 4.5:1 sobre su fondo real; la cifra magenta queda en
  3.66:1, que alcanza porque es texto grande en negrita (mínimo 3:1).
- **Tipografía:** una sola familia, Archivo variable, usando también el eje de ancho
  (`wdth`) como recurso de diseño, de 86 a 118 según el rol.
- **Formulario:** cuatro campos visibles. El quinto es opcional y está plegado, porque
  cada campo extra cuesta conversión. Los errores aparecen junto al campo, al salir de
  él, no todos juntos arriba al enviar.
- **Área táctil:** los botones tienen 44px de alto mínimo.
- **Movimiento:** solo la entrada del titular, y anulada si el sistema pide menos
  movimiento.
