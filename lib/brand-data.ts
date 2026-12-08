import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "María · Jabonería Botánica",
  "description": "Barras artesanales saponificadas en frío con avena, caléndula y carbón activado",
  "avatarUrl": "/media/maria/soap-sculpture-light.webp",
  "whatsappPhone": "+573001234567",
  "email": "maria@gatocolectivo.com",
  "ciudad": "Bogotá, Cali",
  "subdomain": "maria",
  "customDomain": "maria.local",
  "briefAnswers": {
    "instagram": "@maria"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "maria-1",
    "title": "Barra Botánica Avena & Miel (110g)",
    "priceCents": 4500000,
    "slug": "barra-botanica-avena-miel-110g",
    "description": "Barra Botánica Avena & Miel (110g) — Precio COP por confirmar",
    "category": "Jabonería Botánica & Saponificación en Frío",
    "photos": [
      {
        "url": "/media/maria/soap-sculpture-dark.webp"
      }
    ]
  },
  {
    "id": "maria-2",
    "title": "Barra Caléndula & Oliva Piel Sensible (110g)",
    "priceCents": 4500000,
    "slug": "barra-calendula-oliva-piel-sensible-110g",
    "description": "Barra Caléndula & Oliva Piel Sensible (110g) — Precio COP por confirmar",
    "category": "Jabonería Botánica & Saponificación en Frío",
    "photos": [
      {
        "url": "/media/maria/soap-sculpture-light.webp"
      }
    ]
  },
  {
    "id": "maria-3",
    "title": "Barra Carbón Activado & Eucalipto (110g)",
    "priceCents": 4500000,
    "slug": "barra-carbon-activado-eucalipto-110g",
    "description": "Barra Carbón Activado & Eucalipto (110g) — Precio COP por confirmar",
    "category": "Jabonería Botánica & Saponificación en Frío",
    "photos": [
      {
        "url": "/media/maria/soap-sculpture-mobile.webp"
      }
    ]
  }
];
