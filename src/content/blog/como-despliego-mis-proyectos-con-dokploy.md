---
title: Cómo despliego mis proyectos con Dokploy en un VPS
description: Mi flujo para publicar APIs y apps con Docker, Dokploy y subdominios propios, sin pagar un PaaS.
date: 2026-12-21
tags: [Docker, Dokploy, DevOps]
---

Todos los proyectos que ves en mi portafolio corren en un solo VPS con **Dokploy**, un panel open source que se encarga de construir y desplegar contenedores Docker.

## El flujo

1. Cada proyecto tiene su `Dockerfile` en el repositorio.
2. En Dokploy conecto el repo de GitHub y elijo la rama a desplegar.
3. Cada `git push` a esa rama dispara un nuevo build y despliegue automático.
4. Un registro DNS comodín (`*.richidev.cloud`) apunta al VPS, así que cada demo tiene su propio subdominio sin tocar el DNS otra vez.

## Por qué me gusta

- **Costo fijo**: un VPS pequeño aloja varias APIs, bases de datos y esta landing.
- **HTTPS automático**: Dokploy usa Traefik y genera los certificados solo.
- **Lo mismo en local y en producción**: si corre con Docker en mi máquina, corre en el servidor.

## Lo que aprendí

Lo más importante fue separar los secretos del código: las variables de entorno se configuran en el panel y nunca se suben al repositorio.
