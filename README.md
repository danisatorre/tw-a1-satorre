# TW-A1 · Perfil tipo «link in bio»

Página de perfil personal con enlaces, al estilo de las de redes sociales, pensada primero para móvil y con tema claro y oscuro.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **Angular** y **Tailwind CSS 4**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm (y Angular CLI: `npm install -g @angular/cli`).

```bash
npm install
ng serve
```

Abre http://localhost:4200 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/
├── styles.css                 (@import "tailwindcss" y variante dark por clase)
└── app/
    ├── app.ts / app.html      (botón de tema y composición)
    ├── data/perfil.ts         (perfil, enlaces, redes y destacado)
    ├── services/tema.ts       (señal del tema + localStorage)
    └── components/            (standalone)
        ├── perfil/            (foto redonda, nombre, usuario y bio)
        ├── redes-sociales/    (fila de iconos)
        ├── lista-enlaces/     (@for de enlaces)
        ├── boton-enlace/      (botón grande con contador de clics)
        └── destacado/         (tarjeta de último proyecto)
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `Perfil` | perfil (input.required) | Foto rounded-full, nombre, usuario y biografía. |
| `RedesSociales` | redes | Iconos SVG en una fila con @for. |
| `ListaEnlaces` | enlaces | Recorre los 6 enlaces con @for y pasa cada uno a BotonEnlace. |
| `BotonEnlace` | enlace | Botón grande; cuenta los clics con una señal y los guarda en localStorage. |
| `Destacado` | destacado | Tarjeta del último proyecto. |
| `TemaService` | — | Señal oscuro + effect que pone o quita la clase dark en <html> y la guarda en localStorage. |

## Requisitos cubiertos

- Foto de perfil redonda, nombre, usuario y biografía.
- 6 enlaces en botones grandes generados desde un array.
- Iconos de redes sociales en una fila.
- Tarjeta destacada de «último proyecto».
- Botón para cambiar entre tema claro y oscuro.
- Componentes standalone Perfil, ListaEnlaces, BotonEnlace y Destacado (y RedesSociales).
- @for e input().
- Mobile-first centrado con max-w-md y mx-auto.
- Variante dark: de Tailwind controlada desde Angular.
- Ampliaciones: preferencia de tema en localStorage y contador de clics de cada enlace.

## Recursos

- Documentación oficial de Tailwind (tailwindcss.com/docs) y de Angular (angular.dev).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de tailwind y Angular
- La IA la he usado también para que me genere los svg que uso de imagenes en la web y para rellenar datos ficticios como por ejemplo en `src/data/perfil.ts`.