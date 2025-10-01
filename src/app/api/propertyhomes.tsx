// Archivo: propertyHomes.ts

import { PropertyHomes } from '@/types/propertyhomes';

export const propertyHomes: PropertyHomes[] = [
 {
  name: 'Agua',
          slug: 'serenity-height-villas', 
      images: [
     { src: "/images/properties/agua.jpg" }
     ],
    // 💧 Descripción AGUA
    descriptionText: 'Describe la disponibilidad, calidad, y gestión de los recursos hídricos. Incluye la fuente de abastecimiento (superficial, subterránea), la potabilidad y el tratamiento de aguas residuales. Es fundamental para la vida, la agricultura y la industria.'
    },
     {
     name: 'Clima',
    slug: 'mountain-retreat-villa',
    images: [
      { src: "/images/properties/clima.jpg" }
    ],
    // ☀️ Descripción CLIMA
    descriptionText: 'Caracteriza las condiciones atmosféricas a largo plazo de una región. Detalla el régimen de temperaturas (máximas, mínimas, promedio), la precipitación (tipo, cantidad), la humedad y los patrones de viento. Afecta la agricultura, la energía y la infraestructura.'
  },
  {
    name: 'Energía Eléctrica',
    slug: 'modern-luxe-villa',
    images: [
      { src: "/images/properties/energia.jpg" }
    ],
    // ⚡ Descripción ENERGÍA ELÉCTRICA
    descriptionText: 'Refiere a la capacidad, fuentes y confiabilidad del suministro eléctrico. Abarca la capacidad instalada de generación, la cobertura de la red de distribución y la estabilidad del servicio. Es crucial para el desarrollo económico y la calidad de vida.'
  },
  {
    name: 'Industria Local',
    slug: 'royal-orchid-villas',
    images: [
      { src: "/images/properties/industria.jpg" }
    ],
    // 🏭 Descripción INDUSTRIA LOCAL
    descriptionText: 'Especifica el tipo, tamaño e importancia de las actividades productivas dominantes en la zona. Describe los sectores clave, el número de empresas, el empleo generado y su contribución al PIB local.'
  },
  {
    name: 'Información Geográfica',
    slug: 'agua-info-geografica',
    images: [
      { src: "/images/properties/info_geo.jpg" }
    ],
    // 🗺️ Descripción INFO GEOGRÁFICA
    descriptionText: 'Proporciona el contexto físico y espacial de la ubicación. Incluye coordenadas geográficas, altitud, topografía (ej. llanura, montaña), hidrografía y límites territoriales. Define las características naturales del entorno.'
  },
  {
    name: 'Infraestructura',
    slug: 'imperial-pearn-villas',
    images: [
      { src: "/images/properties/infraestructura.jpg" }
    ],
    // 🏗️ Descripción INFRAESTRUCTURA
    descriptionText: 'Detalla las instalaciones y redes básicas que soportan las funciones de una sociedad y su economía. Esto incluye el estado y extensión de las carreteras, puertos, aeropuertos, redes de comunicación y sistemas de saneamiento.'
  },
   

];