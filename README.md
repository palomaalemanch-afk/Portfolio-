# Prime Move Studio

Base visual inicial para la web de Prime Move Studio.

Esta etapa define:

- Estilos globales.
- Paleta de colores.
- Sistema tipografico.
- Componentes base reutilizables.
- Layout principal.
- Hero base con espacio preparado para render 3D.

No incluye formularios, seleccion de servicios ni logica interactiva avanzada.

## Base de datos

El proyecto deja preparada la configuracion de Supabase Postgres en `.env.example`.

Para conectar desde un backend o una futura app con servidor:

1. Copiar `.env.example` a `.env`.
2. Reemplazar `[YOUR-PASSWORD]` por la password real de Supabase.
3. Usar `DATABASE_URL` para runtime mediante pooler transaction-mode.
4. Usar `DIRECT_URL` para migraciones mediante pooler session-mode.

No conectar Postgres directo desde el navegador: las credenciales quedarian expuestas.

## Prisma

El proyecto incluye una configuracion inicial de Prisma en `prisma/schema.prisma`.

Scripts preparados:

- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:studio`

Los modelos de datos se agregaran cuando definamos que va a guardar la experiencia
interactiva, por ejemplo diagnosticos, consultas, selecciones o formularios.

## Calendly

La integracion de reuniones queda preparada en `integrations/calendly-inline.html`.

URL configurada:

`https://calendly.com/palomaalemanch/30min?primary_color=ac0f0f`

Cuando construyamos la seccion de contacto o agenda, se puede insertar ese widget
inline o adaptar la misma URL a un boton/modal.
