# Flujo de trabajo

Cada cambio pasa por tres etapas. No se avanza a la siguiente sin el OK de Ricardo.

1. **Local** (cualquiera de sus equipos): trae lo último de GitHub antes de empezar y trabaja cada cambio en su propia rama. Prueba con `npm run dev` y `npm run build`, y revisa el diff ahí.
2. **Preproducción**: con su OK, sube la rama y despliégala en el Dokploy del homelab.
3. **Producción**: con un segundo OK, une la rama a `v2` y despliégala en el Dokploy del VPS. Un push a `v2` publica la web, así que nunca subas cambios directo a esa rama.

Antes de cambiar de equipo, sube la rama a GitHub, también con su OK.

El repositorio es público: no guardes IPs, claves, teléfonos ni otros datos internos.
