'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Droplets,
  Leaf,
  Clock,
  Heart,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Sun,
  Moon,
  Wind,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import SculptureHero from '@/components/ui/liquid-sculpture-hero';
import { type ProductItem } from './client-interactions';

interface MariaBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const BOTANICAL_RITUALS = [
  {
    id: 'calma',
    name: 'Calma & Piel Sensible',
    ingredient: 'Caléndula Silvestre & Manzanilla',
    curado: '4 semanas',
    icon: Sun,
    color: 'from-amber-400 to-amber-600',
    description: 'Infusión en aceite de oliva virgen extra. Alivia rojeces, dermatitis e hidrata pieles reactivas sin fragancias artificiales.',
  },
  {
    id: 'renovacion',
    name: 'Renovación & Firmeza',
    ingredient: 'Café de Origen & Aceite de Ricino',
    curado: '5 semanas',
    icon: Wind,
    color: 'from-amber-700 to-stone-900',
    description: 'Exfoliante suave con posos de café tostado del Valle. Estimula la circulación y tonifica con espuma cremosa natural.',
  },
  {
    id: 'purificante',
    name: 'Purificante & Equilibrio',
    ingredient: 'Arcilla Verde & Árbol de Té',
    curado: '4 semanas',
    icon: Leaf,
    color: 'from-emerald-600 to-emerald-800',
    description: 'Equilibra el exceso de grasa y descongestiona los poros suavemente, respetando el manto lipídico de la piel.',
  },
  {
    id: 'sueno',
    name: 'Serenidad Nocturna',
    ingredient: 'Lavanda Francesa & Manteca de Karité',
    curado: '6 semanas',
    icon: Moon,
    color: 'from-purple-500 to-indigo-700',
    description: 'Aromaterapia pura antes de dormir. La manteca de karité nutre mientras el aroma herbal relaja el sistema nervioso.',
  },
];

export function MariaBespokeHome({ meta, products = [] }: MariaBespokeHomeProps) {
  const [selectedRitual, setSelectedRitual] = useState(BOTANICAL_RITUALS[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola María! Me encantó tu taller de jabones artesanales. Quisiera consultar sobre el ritual de ${selectedRitual.name}.`,
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. SCULPTURE HERO — Liquid WebGL2 Simulation */}
      <div className="relative overflow-hidden border-b border-stone-200/80 dark:border-stone-800/80">
        <SculptureHero
          src="/media/maria/soap-sculpture-light.webp"
          darkSrc="/media/maria/soap-sculpture-dark.webp"
          mobileSrc="/media/maria/soap-sculpture-mobile.webp"
          imageAlt="Escultura fluida de jabón botánico artesanal en proceso de curado"
          brand={meta.title}
          eyebrow="Taller de Jabonería Botánica · Santiago de Cali"
          headline="El arte paciente de la"
          headlineAccent="saponificación en frío."
          body="Formulamos barras de cuidado vivo a partir de aceites vegetales prensados en frío, flores silvestres y aceites esenciales puros. Cuatro semanas de curado paciente en madera para transformar tu baño diario en un templo de bienestar."
          showNav={false}
          primaryCta={{
            label: 'Ver Barras Botánicas',
            href: '#coleccion',
          }}
          secondaryCta={{
            label: 'Consultar por WhatsApp',
            href: ctaWaUrl || '#contacto',
            external: true,
          }}
          hint="Interactúa con la escultura de jabón: el fluido reacciona a tu tacto"
          hintTouch="Desliza para mover las ondas de aceites esenciales"
          background="#FAF7F2"
          darkBackground="#120E0C"
          textColor="#292524"
          accentColor="#92400E"
        />
      </div>

      {/* 2. THE BOTANICAL MANIFESTO — 3 Pure Pillars */}
      <section className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-stone-950 border-b border-stone-200/80 dark:border-stone-800/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <span className="text-xs font-mono tracking-widest uppercase text-amber-800 dark:text-amber-400 font-semibold block mb-2">
              Filosofía del Taller
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
              Cosmética viva, sin atajos industriales.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              La mayoría de jabones comerciales no son jabón: son barras de detergente sintético con sulfatos que resecan tu barrera natural. En nuestro obrador caleño devolvemos la pureza al ritual.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-3xl p-8 bg-white/90 dark:bg-stone-900/80 border border-stone-200/90 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-5">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-stone-950 dark:text-stone-50 mb-2">
                Curado en Madera (30 Días)
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                Cada lote reposa en bandejas de cedro en un ambiente ventilado de Cali. Con el tiempo, el agua se evapora suavemente, logrando una barra dura, densa y de larga duración.
              </p>
            </div>

            <div className="rounded-3xl p-8 bg-white/90 dark:bg-stone-900/80 border border-stone-200/90 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mb-5">
                <Droplets className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-stone-950 dark:text-stone-50 mb-2">
                Glicerina Natural Retenida
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                A diferencia de la industria que extrae la glicerina para venderla aparte, nosotros conservamos el 100% de la glicerina vegetal originada durante la saponificación.
              </p>
            </div>

            <div className="rounded-3xl p-8 bg-white/90 dark:bg-stone-900/80 border border-stone-200/90 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-5">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-stone-950 dark:text-stone-50 mb-2">
                0% Sulfatos, Parabenos o Siliconas
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                Sin fragancias sintéticas irritantes. Perfumamos exclusivamente con extractos botánicos y aceites esenciales de grado terapéutico cultivados de forma responsable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE RITUAL MATCHER */}
      <section className="py-16 sm:py-20 bg-stone-100/60 dark:bg-stone-900/50 border-b border-stone-200/80 dark:border-stone-800/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono tracking-widest uppercase text-amber-800 dark:text-amber-400 font-semibold block">
                Descubre tu Fórmula
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                Selecciona la necesidad de tu piel
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                Cada barra está formulada con un índice de sobreengrasado único para nutrir diferentes biotipos de piel en el clima cálido de Cali.
              </p>

              <div className="flex flex-col gap-2 pt-3">
                {BOTANICAL_RITUALS.map((ritual) => {
                  const Icon = ritual.icon;
                  const isSelected = selectedRitual.id === ritual.id;
                  return (
                    <button
                      key={ritual.id}
                      onClick={() => setSelectedRitual(ritual)}
                      className={cn(
                        'flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all min-h-[48px]',
                        isSelected
                          ? 'border-amber-600 bg-amber-500/10 text-stone-950 dark:text-stone-50 shadow-xs'
                          : 'border-stone-200 dark:border-stone-800 bg-white/70 dark:bg-stone-900/60 text-stone-700 dark:text-stone-300 hover:border-amber-400'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'h-9 w-9 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br text-white',
                            ritual.color
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-semibold">{ritual.name}</span>
                      </div>
                      <span className="text-xs text-stone-400 font-mono">{ritual.curado}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl p-8 sm:p-10 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-md relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800 mb-6">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Ficha Botánica Oficial
                  </span>
                  <span className="text-xs bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 font-semibold px-2.5 py-1 rounded-full">
                    Curado: {selectedRitual.curado}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-stone-950 dark:text-stone-50 mb-2">
                  {selectedRitual.name}
                </h3>
                <p className="text-xs text-amber-800 dark:text-amber-300 font-medium mb-4">
                  Ingrediente activo: {selectedRitual.ingredient}
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
                  {selectedRitual.description}
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
                  <Button
                    asChild
                    className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl min-h-[44px] px-6 text-xs font-bold gap-2"
                  >
                    <a
                      href={
                        whatsappLinkFor(meta, {
                          customMessage: `¡Hola María! Quisiera pedir la barra de ${selectedRitual.name} (${selectedRitual.ingredient}).`,
                        }) || '#'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Pedir esta barra por WhatsApp</span>
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-2xl min-h-[44px] text-xs">
                    <Link href={`${basePath}/catalogo`}>Ver catálogo completo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT SHOWCASE — Curated Soaps */}
      <section id="coleccion" className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-stone-950 border-b border-stone-200/80 dark:border-stone-800/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-amber-800 dark:text-amber-400 font-semibold block mb-1">
                Lotes Disponibles
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                Barras de Edición Limitada
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                Elaboradas en lotes pequeños de 20 a 30 barras para garantizar frescura y calidad botánica.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400 hover:text-amber-900 transition-colors"
            >
              <span>Ver todas las piezas</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/maria/soap-sculpture-light.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola María! Me interesa encargar la barra "${prod.title}" que vi en tu vitrina de El Gato Colectivo.`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100 dark:bg-stone-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Saponificado en frío
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950 dark:text-stone-50">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-amber-800 dark:text-amber-400 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                        {prod.description || 'Barra botánica elaborada con aceites vegetales puros y extractos naturales.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-2">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. GIFT BOX / RITUAL PERSONALIZADO */}
      <section className="py-16 sm:py-20 bg-stone-900 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Cajas de Regalo Botánicas para Ocasiones Especiales
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            Armamos kits artesanales en cajas de madera o fibra de caña con jabonera en madera teca calada, ramitas de lavanda seca y dedicatoria caligrafiada a mano en Cali.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-amber-600 hover:bg-amber-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola María! Me gustaría cotizar una caja de regalo botánica personalizada para un detalle especial.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cotizar caja de regalo por WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Ver canales de contacto</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
