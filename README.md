# Torrus — sitio web (Next.js)

Migración del sitio de Lovable (TanStack Start) a **Next.js 15 + Tailwind v4**, como sitio **100% estático**
(`next build` genera `out/`). Sin blog, sin base de datos, sin dependencias de Lovable.

## Antes del primer deploy

1. **Logo**: copia `torrus-logo.png` a `public/torrus-logo.png` (Lovable lo guardaba en su CDN; no venía en el zip).
   Pesa ~900 KB: conviene comprimirlo (p. ej. tinypng.com) porque se carga arriba de todo.
2. **Formulario de contacto** (opcional pero recomendado): crea un formulario gratis en formspree.io y pon su URL en
   `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`. Sin esa variable, el botón abre el correo del visitante con el mensaje redactado.

## Local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera out/
```

## Despliegue en AWS Amplify Hosting

1. Sube el proyecto a un repo de GitHub (privado).
2. AWS Console → **Amplify** → *Create new app* → GitHub → repo y rama `main`.
   Usa `amplify.yml` (build → carpeta `out`) y `customHttp.yml` (cabeceras de seguridad).
3. *Advanced settings → Environment variables*: `NEXT_PUBLIC_SITE_URL=https://torrus.com.ec`
   y, si lo usas, `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`.
4. *Save and deploy*. Cada push a `main` redepliega solo.
5. *Hosting → Rewrites and redirects*: agrega `/<*>` → `/404.html` tipo **404 (Rewrite)** para la página 404 propia.

### Dominio torrus.com.ec

Amplify → *Hosting → Custom domains → Add domain* → `torrus.com.ec`.

- **DNS en Route 53**: Amplify crea registros y certificado SSL automáticamente.
- **DNS en otro proveedor**: Amplify muestra un CNAME de validación del certificado y los registros para `@` y `www`;
  cópialos en tu proveedor. Para el apex necesitas ALIAS/ANAME/CNAME flattening (Cloudflare sí lo tiene);
  si tu proveedor no lo soporta, mueve el DNS a Route 53.

Cuando el dominio quede verificado en Amplify, **desconéctalo en Lovable**.
