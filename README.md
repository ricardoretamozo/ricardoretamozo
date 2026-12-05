# richidev.cloud — Portafolio & Hub de Proyectos (v2)

Landing page personal y hub de proyectos de **Ricardo Retamozo**, construida con **Astro 5 + Tailwind CSS v4** y lista para desplegarse con Docker en **Dokploy**.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

## Personalizar contenido

Toda la información personal, stack, proyectos y redes está centralizada en [`src/data/site.ts`](src/data/site.ts).

## Deploy en Dokploy

1. Conecta este repositorio en Dokploy (`Settings → Git`) y selecciona la rama `v2` (o haz merge a `master`).
2. En **Build Type** elige **`Dockerfile`**.
3. En **Domains** agrega `richidev.cloud` (y opcionalmente `www.richidev.cloud`) apuntando al puerto **`80`** con **HTTPS (Let's Encrypt)** activado.
4. Haz clic en **Deploy**.
