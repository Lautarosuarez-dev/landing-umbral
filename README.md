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

- **El formulario no envía nada.** Muestra un mensaje de confirmación en pantalla y ahí
  termina. Para que llegue a algún lado hay que conectarlo a un servicio de formularios
  (Formspree, Netlify Forms, Google Forms) o a un backend propio.
- Cambiar textos, nombre, mail de contacto y el rubro.
- Agregar una imagen de Open Graph (`og:image`, 1200×630 px). Sin ella la tarjeta
  que arma WhatsApp o X muestra título y descripción, pero no imagen.

## La calculadora

Hace una cuenta sola, declarada en pantalla:

```
inversión mensual × (3 − ROAS actual) × 12
```

El 3 es el ROAS objetivo. Está en `app.js`, en la constante `TARGET_ROAS`.
