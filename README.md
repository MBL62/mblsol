# MBL Soluciones Integrales (`mblsol.cl`)

Sitio web corporativo migrado desde Wix a **Next.js**, pensado para alojarse con **$0 costo mensual** en **Vercel** y conectarse al dominio **`mblsol.cl`** registrado en **NIC Chile (`nic.cl`)**.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Despliegue en Vercel + GitHub + NIC Chile

1. Crea un repositorio en GitHub (por ejemplo `https://github.com/MBL62/mblsol`) y sube el código:
   ```bash
   git add .
   git commit -m "Sitio inicial MBL Soluciones Integrales"
   git branch -M main
   git remote add origin https://github.com/MBL62/mblsol.git
   git push -u origin main
   ```
2. En **Vercel** (`vercel.com`), haz clic en **Add New → Project**, importa `MBL62/mblsol` y presiona **Deploy** (Plan Hobby gratuito).
3. En el proyecto de Vercel ve a **Settings → Domains** y agrega `mblsol.cl` (y `www.mblsol.cl`).
4. En **NIC Chile (`nic.cl`) → Mis dominios → `mblsol.cl` → Configuración Técnica**, configura los registros DNS que te muestre Vercel (normalmente registro `A` para `@` → `76.76.21.21` y `CNAME` para `www` → `cname.vercel-dns.com`, o los nameservers `ns1.vercel-dns.com` / `ns2.vercel-dns.com`).
