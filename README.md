# SYQEN

> Tu vida, organizada inteligentemente.

SYQEN es una plataforma SaaS de asistencia personal, organización y productividad, con un asistente de inteligencia artificial como núcleo funcional. Permite transformar instrucciones en lenguaje natural en tareas, eventos y recordatorios concretos.

## Estado

En desarrollo.

## Stack

| Capa | Tecnologías |
|---|---|
| Frontend | Next.js · React · TypeScript · Tailwind CSS · next-intl · PWA |
| Backend | NestJS · TypeScript · API REST · Swagger/OpenAPI |
| Base de datos | PostgreSQL (Supabase) · TypeORM |
| Inteligencia artificial | Gemini API, detrás de una capa de proveedores intercambiable |
| Pruebas | Jest · Supertest |

## Estructura

```
apps/web     aplicación de los usuarios y sitio público
apps/admin   panel privado del propietario
apps/api     API y procesos en segundo plano
packages/    código compartido
```
