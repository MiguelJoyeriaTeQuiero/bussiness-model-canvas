/* ─────────────────────────────────────────────────────────────
   Business Model Canvas · Te Quiero Jewels
   Contenido portado del documento original (Plan Estratégico 2025–2030).
   ───────────────────────────────────────────────────────────── */

export type Horizon = "present" | "future";
export type TagAccent = "default" | "azul" | "oro";
export type BlockVariant = "default" | "value" | "cost" | "revenue";

export interface Tag {
  label: string;
  horizon: Horizon | "both";
  accent?: TagAccent;
}

export interface DetailSection {
  title: string;
  items: string[];
}

export interface HorizonContent {
  label: string;
  sections: DetailSection[];
}

export interface CanvasBlock {
  id: string;
  number: string;
  title: string;
  icon: string;
  subtitle: string;
  area: string;
  variant: BlockVariant;
  summary: Record<Horizon, string>;
  tags: Tag[];
  content: Record<Horizon, HorizonContent>;
}

export const HORIZON_META: Record<
  Horizon,
  { label: string; year: string; context: string }
> = {
  present: {
    label: "Hoy",
    year: "2025",
    context: "Situación actual · Te Quiero Jewels, Tenerife",
  },
  future: {
    label: "Visión",
    year: "2030",
    context: "Plan estratégico de expansión en Canarias",
  },
};

export const BLOCKS: CanvasBlock[] = [
  {
    id: "socios",
    number: "01",
    title: "Socios Clave",
    icon: "🤝",
    subtitle: "Alianzas estratégicas y red de abastecimiento",
    area: "socios",
    variant: "default",
    summary: {
      present:
        "Proveedores de metales preciosos, refinerías y socios de abastecimiento en Tenerife y Canarias.",
      future:
        "Red ampliada de fabricantes y refinerías para diversificar suministro, alianzas locales y socios de e-commerce y logística.",
    },
    tags: [
      { label: "SAR Recycling", horizon: "present", accent: "oro" },
      { label: "Refinerías", horizon: "present" },
      { label: "Fabricantes", horizon: "present" },
      { label: "Alianzas estrat.", horizon: "future", accent: "azul" },
      { label: "Logística", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Situación 2025",
        sections: [
          {
            title: "Proveedores principales",
            items: [
              "SAR Recycling: proveedor estratégico de oro reciclado y segunda mano",
              "Refinerías de metales preciosos para abastecimiento de materia prima",
              "Fabricantes y talleres de joyería para producto terminado",
              "Compañías de empeño y compra-venta locales",
            ],
          },
          {
            title: "Naturaleza de las alianzas",
            items: [
              "Relación de dependencia parcial con SAR Recycling (riesgo identificado en DAFO)",
              "Mercado de proveedores fragmentado en Canarias",
              "Sin contratos de exclusividad documentados formalmente",
              "Sector aún inmaduro con poca integración vertical",
            ],
          },
        ],
      },
      future: {
        label: "Objetivo 2030",
        sections: [
          {
            title: "Diversificación de la cadena de suministro",
            items: [
              "Ampliar red de refinerías y fabricantes alternativos para reducir dependencia de SAR",
              "Establecer acuerdos con refinerías de oro en Península e internacionales",
              "Explorar viabilidad de integración vertical (refinería propia a largo plazo)",
              "Alianzas con fabricantes de líneas masculinas, infantiles y materiales alternativos",
            ],
          },
          {
            title: "Nuevas alianzas estratégicas",
            items: [
              "Partners tecnológicos para e-commerce, ERP y CRM",
              "Agencias de medios y marketing digital para presencia omnicanal",
              "Posibles adquisiciones de operadores locales menores en Canarias",
              "Socios logísticos para envíos, devoluciones y escalabilidad",
            ],
          },
        ],
      },
    },
  },
  {
    id: "actividades",
    number: "02",
    title: "Actividades Clave",
    icon: "⚙️",
    subtitle: "Operaciones que hacen funcionar el modelo de negocio",
    area: "actividades",
    variant: "default",
    summary: {
      present:
        "Venta en tiendas físicas, compra-venta de oro, empeños y gestión de stock.",
      future:
        "Expansión multinsular, gestión omnicanal con e-commerce y trazabilidad de inventario con ERP.",
    },
    tags: [
      { label: "Venta física", horizon: "present" },
      { label: "Compra-venta oro", horizon: "present", accent: "oro" },
      { label: "Empeños", horizon: "present" },
      { label: "E-commerce", horizon: "future", accent: "azul" },
      { label: "ERP", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Situación 2025",
        sections: [
          {
            title: "Core del negocio",
            items: [
              "Venta al por menor de joyería en tiendas físicas (Tenerife)",
              "Compra-venta de metales preciosos y joyas de segunda mano",
              "Servicio de empeños con valoración y custodia",
              "Gestión de escaparates y presentación de producto en tienda",
            ],
          },
          {
            title: "Operaciones de soporte",
            items: [
              "Gestión de stock mediante control rudimentario (área de mejora)",
              "Coordinación de personal de tienda y atención al cliente",
              "Aprovisionamiento y relación con proveedores de metales",
              "Cumplimiento normativo (Ley 17/1985 metales preciosos, RGPD)",
            ],
          },
        ],
      },
      future: {
        label: "Objetivo 2030",
        sections: [
          {
            title: "Transformación digital y operativa",
            items: [
              "Lanzamiento y gestión de e-commerce con catálogo actualizado",
              "Implantación de ERP para integrar inventario, ventas y facturación",
              "Sistemas de trazabilidad de stock en tiempo real entre tiendas",
              "Digitalización de procesos administrativos (papeleo de tiendas)",
            ],
          },
          {
            title: "Expansión territorial",
            items: [
              "2026: apertura de 4 tiendas en Gran Canaria",
              "2027: 2 Gran Canaria + 1 Lanzarote",
              "2028: 3 Gran Canaria + 1 Lanzarote",
              "2029: 1 La Palma — objetivo de red multinsular consolidada",
              "Estandarización de procesos para escalabilidad de la red",
            ],
          },
        ],
      },
    },
  },
  {
    id: "propuesta",
    number: "03 · Centro",
    title: "Propuesta de Valor",
    icon: "💎",
    subtitle: "El corazón del modelo de negocio de Te Quiero",
    area: "propuesta",
    variant: "value",
    summary: {
      present:
        "Democratizar el lujo. Joyería accesible, transparente y significativa como bien de consumo, símbolo emocional e inversión segura.",
      future:
        "Cadena de joyería líder en Canarias. Microlujo, personalización y sostenibilidad con marca propia diferenciada y experiencia omnicanal excelente.",
    },
    tags: [
      { label: "Lujo accesible", horizon: "present", accent: "oro" },
      { label: "Valor refugio", horizon: "present", accent: "oro" },
      { label: "Transparencia", horizon: "present" },
      { label: "Marca propia", horizon: "future", accent: "azul" },
      { label: "Microlujo", horizon: "future", accent: "azul" },
      { label: "Sostenibilidad", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Propuesta actual 2025",
        sections: [
          {
            title: "Democratizar el lujo",
            items: [
              "“Permitir que cada cliente exprese su identidad a través de una joya”",
              "Joyería como bien de lujo accesible para cualquier nivel adquisitivo",
              "Joya como símbolo emocional vinculado a momentos vitales (bodas, aniversarios, regalos)",
              "Oro como activo de inversión seguro y valor refugio, explicado con transparencia",
            ],
          },
          {
            title: "Diferenciadores actuales",
            items: [
              "Transparencia en precios, quilataje y valoración en compra-venta",
              "Servicio de empeños y segunda mano como ventaja frente a la competencia",
              "Equipo cercano, honesto y con alta motivación",
              "Variedad de surtido: oro, plata, acero — todas las edades y estilos",
            ],
          },
        ],
      },
      future: {
        label: "Propuesta evolucionada 2030",
        sections: [
          {
            title: "Cadena líder en Canarias",
            items: [
              "Red de joyerías con mayor cobertura geográfica en el archipiélago",
              "Marca propia con identidad diferenciada y posicionamiento de microlujo",
              "Líneas específicas: masculina, infantil, materiales alternativos (acero, plata premium)",
              "Experiencia de compra excelente en todos los puntos de contacto (tienda + online)",
            ],
          },
          {
            title: "Nuevos vectores de valor",
            items: [
              "Personalización y microlujo como tendencias centrales de la oferta",
              "Sostenibilidad: metales reciclados, packaging ecológico, economía circular",
              "Financiación a clientes como propuesta diferencial frente a la competencia",
              "Omnicanalidad: misma experiencia en tienda física, online y app",
            ],
          },
        ],
      },
    },
  },
  {
    id: "relaciones",
    number: "04",
    title: "Relaciones con Clientes",
    icon: "❤️",
    subtitle: "Cómo se construye y mantiene la relación con cada segmento",
    area: "relaciones",
    variant: "default",
    summary: {
      present:
        "Atención cercana y personalizada en tienda. Alta confianza como activo principal.",
      future:
        "CRM para campañas personalizadas, app propia con reservas y programas de fidelización para público joven y turistas.",
    },
    tags: [
      { label: "Atención personal", horizon: "present" },
      { label: "Confianza", horizon: "present", accent: "oro" },
      { label: "CRM", horizon: "future", accent: "azul" },
      { label: "App propia", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Situación 2025",
        sections: [
          {
            title: "Tipo de relación actual",
            items: [
              "Atención personal y directa en tienda como principal vínculo",
              "Alta percepción de confianza y cercanía por parte del cliente",
              "Conocimiento del cliente por repetición de visitas (relación informal)",
              "Sin planes estructurados de fidelización documentados",
            ],
          },
          {
            title: "Áreas de mejora identificadas",
            items: [
              "Ausencia de CRM o base de datos de clientes segmentada",
              "Sin comunicación digital activa (redes sociales, email marketing)",
              "Tiempos de espera en empeños y reservas que generan fricción",
              "Poca orientación al turista y al cliente internacional",
            ],
          },
        ],
      },
      future: {
        label: "Objetivo 2030",
        sections: [
          {
            title: "Fidelización y CRM",
            items: [
              "CRM integrado para segmentar y activar campañas personalizadas",
              "Programas de fidelización específicos para público joven (25-45 años) y turistas",
              "App propia para reservas, tasaciones y consulta de precios en tiempo real",
              "Chat y atención rápida multicanal para reducir tiempos de respuesta",
            ],
          },
          {
            title: "Experiencia de cliente",
            items: [
              "Escaparates renovados y comunicación activa de ofertas en tienda",
              "Personal formado en idiomas para atención a turistas (inglés, alemán)",
              "Experiencias de compra personalizadas alineadas con microlujo y sostenibilidad",
              "Campañas dirigidas a jóvenes sobre el oro como activo seguro y regalo",
            ],
          },
        ],
      },
    },
  },
  {
    id: "segmentos",
    number: "05",
    title: "Segmentos de Clientes",
    icon: "👥",
    subtitle: "A quién sirve Te Quiero Jewels",
    area: "segmentos",
    variant: "default",
    summary: {
      present:
        "Clientela local femenina 35-65 años. Jubilados. Compradores de ocasión especial.",
      future:
        "Generación X y Millennials como target primario, turistas, clientela internacional y nuevas líneas masculinas e infantiles.",
    },
    tags: [
      { label: "Mujeres 35-65", horizon: "present", accent: "oro" },
      { label: "Jubilados", horizon: "present" },
      { label: "Ocasión especial", horizon: "present" },
      { label: "Millennials", horizon: "future", accent: "azul" },
      { label: "Turistas", horizon: "future", accent: "azul" },
      { label: "Línea masculina", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Segmentos actuales 2025",
        sections: [
          {
            title: "Segmento primario",
            items: [
              "Mujeres locales de 35 a 65 años — mayor poder adquisitivo y frecuencia de compra",
              "Jubilados como segmento clave: mayor capacidad de ahorro e inversión",
              "Compradores de ocasión especial: bodas, aniversarios, comuniones, herencias",
              "Clientela local de Santa Cruz de Tenerife y La Laguna (renta más alta de la isla)",
            ],
          },
          {
            title: "Segmento secundario / latente",
            items: [
              "Población inmigrante con fuerte cultura joyera (Hispanoamérica, Marruecos)",
              "Compradores de inversión: clientes que buscan oro como valor refugio",
              "Turistas internacionales en la isla (mercado aún no trabajado de forma activa)",
              "Hombres y familias jóvenes (segmento desatendido en surtido actual)",
            ],
          },
        ],
      },
      future: {
        label: "Segmentos objetivo 2030",
        sections: [
          {
            title: "Ampliación del target",
            items: [
              "Generación X (40-55 años) como target primario: mayor capacidad de compra",
              "Millennials (25-40 años): atraer con microlujo, personalización y e-commerce",
              "Turistas en zonas estratégicas (aeropuertos, centros turísticos, CC)",
              "Clientela internacional en Gran Canaria, Lanzarote y La Palma",
            ],
          },
          {
            title: "Nuevos segmentos por línea de producto",
            items: [
              "Hombres: nueva línea masculina de joyería y accesorios (nicho desatendido)",
              "Bebés e infantil: joyas para bautizos, primeras comuniones — segmento emocional",
              "Inversores minoristas: posicionamiento del oro como activo alternativo accesible",
              "Clientes digitales: perfil que descubre la marca online y compra en tienda o web",
            ],
          },
        ],
      },
    },
  },
  {
    id: "recursos",
    number: "06",
    title: "Recursos Clave",
    icon: "🏛️",
    subtitle: "Los activos que hacen posible la propuesta de valor",
    area: "recursos",
    variant: "default",
    summary: {
      present:
        "Solidez financiera, stock de oro, activos inmobiliarios y equipo comprometido.",
      future:
        "ERP y trazabilidad, plataforma e-commerce, marca propia consolidada y red de tiendas en Canarias.",
    },
    tags: [
      { label: "Stock de oro", horizon: "present", accent: "oro" },
      { label: "Sin deuda", horizon: "present" },
      { label: "Inmuebles", horizon: "present" },
      { label: "ERP", horizon: "future", accent: "azul" },
      { label: "Marca propia", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Recursos actuales 2025",
        sections: [
          {
            title: "Recursos financieros y tangibles",
            items: [
              "Alta liquidez y ausencia de deuda financiera (solvencia destacada)",
              "Stock de oro y joyas como activo que tiende a revalorizarse",
              "Activos inmobiliarios en Tenerife que refuerzan la estabilidad patrimonial",
              "Márgenes de EBITDA alineados con benchmarks del sector joyero",
            ],
          },
          {
            title: "Recursos humanos e intangibles",
            items: [
              "Equipo comprometido con alta motivación y baja rotación de personal",
              "Conocimiento del mercado local y relaciones con proveedores consolidadas",
              "Reputación de transparencia y confianza con la clientela local",
              "Posicionamiento como una de las cadenas con mayor cobertura en Tenerife",
            ],
          },
        ],
      },
      future: {
        label: "Recursos a desarrollar hacia 2030",
        sections: [
          {
            title: "Transformación tecnológica",
            items: [
              "ERP para integración y automatización de inventario, ventas y finanzas",
              "Plataforma e-commerce propia con catálogo y pasarela de pago",
              "CRM para gestión de base de datos de clientes y campañas segmentadas",
              "Sistemas de trazabilidad de stock en tiempo real (tiendas + almacén)",
            ],
          },
          {
            title: "Activos estratégicos de marca",
            items: [
              "Marca propia: identidad diferenciada bajo conceptos de exclusividad y microlujo",
              "Red de tiendas en 4 islas (Tenerife, Gran Canaria, Lanzarote, La Palma)",
              "Talento formado en idiomas, ventas consultivas y atención omnicanal",
              "Facturación objetivo: superar 30 millones € en 2030",
            ],
          },
        ],
      },
    },
  },
  {
    id: "canales",
    number: "07",
    title: "Canales",
    icon: "🏪",
    subtitle: "Cómo llega la propuesta de valor al cliente",
    area: "canales",
    variant: "default",
    summary: {
      present: "Tiendas físicas en Tenerife. Canal físico exclusivo.",
      future:
        "Tiendas físicas expandidas en Canarias, e-commerce, redes sociales y estrategia omnicanal por tipología de tienda.",
    },
    tags: [
      { label: "Tiendas físicas", horizon: "present" },
      { label: "Tenerife", horizon: "present", accent: "oro" },
      { label: "Gran Canaria", horizon: "future", accent: "azul" },
      { label: "Lanzarote", horizon: "future", accent: "azul" },
      { label: "E-commerce", horizon: "future", accent: "azul" },
    ],
    content: {
      present: {
        label: "Canales actuales 2025",
        sections: [
          {
            title: "Canal físico (único activo)",
            items: [
              "Tiendas físicas en Tenerife: zonas urbanas (Santa Cruz, La Laguna) y centros comerciales",
              "Escaparates como principal herramienta de atracción y comunicación visual",
              "Presencia en zonas de alta renta per cápita de la isla",
              "Sin página web activa ni presencia en redes sociales estructurada",
            ],
          },
          {
            title: "Brecha digital identificada",
            items: [
              "Ausencia de e-commerce — pérdida de clientes digitales",
              "Redes sociales sin estrategia ni publicación regular",
              "Sin presencia en Google My Business optimizada para turistas",
              "Penetración digital en Canarias por debajo de la media nacional (57%)",
            ],
          },
        ],
      },
      future: {
        label: "Estrategia omnicanal 2030",
        sections: [
          {
            title: "Expansión de la red física",
            items: [
              "2026: 4 nuevas tiendas en Gran Canaria",
              "2027: 2 Gran Canaria + 1 Lanzarote",
              "2028: 3 Gran Canaria + 1 Lanzarote",
              "2029: 1 La Palma · Objetivo: liderazgo de cobertura en Canarias",
            ],
          },
          {
            title: "Canal digital y omnicanalidad",
            items: [
              "E-commerce con catálogo actualizado, pasarela segura y envíos dentro de las islas",
              "Redes sociales con campañas regulares orientadas a tendencias y captación joven",
              "App propia para reservas, tasaciones y fidelización de clientes",
              "Segmentación por tipología de tienda: urbana, turística y centro comercial",
            ],
          },
        ],
      },
    },
  },
  {
    id: "costes",
    number: "08",
    title: "Estructura de Costes",
    icon: "📉",
    subtitle: "Principales partidas de coste del modelo de negocio",
    area: "costes",
    variant: "cost",
    summary: {
      present:
        "Aprovisionamiento de metales preciosos, personal, alquileres y seguridad.",
      future:
        "Inversión en ERP y digitalización, apertura de tiendas, desarrollo de e-commerce y marca propia.",
    },
    tags: [
      { label: "Aprovisionamiento", horizon: "present" },
      { label: "Personal", horizon: "present" },
      { label: "Arrendamientos", horizon: "present" },
      { label: "ERP / Digital", horizon: "future" },
      { label: "Nuevas tiendas", horizon: "future" },
    ],
    content: {
      present: {
        label: "Costes 2025",
        sections: [
          {
            title: "Costes principales",
            items: [
              "Aprovisionamiento de metales preciosos (mayor partida — dependiente del precio del oro)",
              "Personal: equipo de tiendas, costes alineados con empresa mediana del sector",
              "Arrendamientos de locales comerciales en zonas de alto tráfico",
              "Seguridad: cristales blindados, alarmas y sistemas de vigilancia (obligatorio legal)",
            ],
          },
          {
            title: "Modelo de costes actual",
            items: [
              "Estructura sin endeudamiento financiero — coste de capital muy bajo",
              "Cobros al contado (sin coste de crédito al cliente)",
              "Control de gasto como política interna activa",
              "Control de stock rudimentario — área de mejora con impacto en eficiencia",
            ],
          },
        ],
      },
      future: {
        label: "Inversiones clave 2025–2030",
        sections: [
          {
            title: "Inversiones en transformación",
            items: [
              "ERP y digitalización de operaciones: inversión necesaria para escalar",
              "Desarrollo e implantación de e-commerce y presencia digital",
              "Apertura y equipamiento de nuevas tiendas en Gran Canaria, Lanzarote y La Palma",
              "Formación de personal: idiomas, ventas consultivas y omnicanalidad",
            ],
          },
          {
            title: "Gestión financiera hacia 2030",
            items: [
              "Mantener política de austeridad y control del gasto durante la expansión",
              "Optimizar márgenes mediante negociación de condiciones con proveedores clave",
              "Mejorar gestión de almacén y reposición para reducir costes de stock",
              "Aprovechamiento de ventajas fiscales canarias (IGIC 6,5% vs IVA 21%) como ventaja competitiva",
            ],
          },
        ],
      },
    },
  },
  {
    id: "ingresos",
    number: "09",
    title: "Fuentes de Ingresos",
    icon: "💰",
    subtitle: "Cómo y de dónde obtiene valor económico Te Quiero",
    area: "ingresos",
    variant: "revenue",
    summary: {
      present:
        "Venta de joyería y metales preciosos. Compra-venta de segunda mano. Empeños al contado.",
      future:
        "Facturación objetivo +30M€ en 2030, e-commerce, financiación a clientes y nuevas líneas de producto.",
    },
    tags: [
      { label: "Venta joyería", horizon: "present" },
      { label: "Compra-venta oro", horizon: "present" },
      { label: "Empeños", horizon: "present" },
      { label: "+30M€ obj. 2030", horizon: "future", accent: "oro" },
      { label: "Financiación", horizon: "future" },
    ],
    content: {
      present: {
        label: "Ingresos actuales 2025",
        sections: [
          {
            title: "Líneas de ingreso principales",
            items: [
              "Venta de joyería nueva: oro (mayor valor), plata y acero (mayor rotación)",
              "Compra-venta de metales preciosos: margen en transacciones de segunda mano",
              "Empeños: ingresos por custodia y diferencial de rescate/vencimiento",
              "Revalorización del stock de oro como activo patrimonial",
            ],
          },
          {
            title: "Modelo de cobro",
            items: [
              "Cobros al contado — sin riesgo de crédito al cliente",
              "Sin sistema de financiación a clientes (ventaja no explotada)",
              "Precio del oro como variable crítica en márgenes de la categoría principal",
              "IGIC 6,5% vs IVA 21% en Península — competitividad de precio significativa",
            ],
          },
        ],
      },
      future: {
        label: "Objetivos de ingreso 2030",
        sections: [
          {
            title: "Objetivo financiero: +30M€",
            items: [
              "Facturación objetivo 2030: superar 30 millones de euros (vs situación actual)",
              "Crecimiento mediante apertura de nuevas tiendas en Canarias (expansión orgánica)",
              "E-commerce como canal complementario con potencial de crecimiento acelerado",
              "Adquisición de operadores locales menores para acelerar el crecimiento",
            ],
          },
          {
            title: "Nuevas líneas de ingreso",
            items: [
              "Financiación a clientes como servicio diferencial (sin coste directo visible para el cliente)",
              "Nuevas líneas de producto: masculina, infantil, materiales alternativos (plata premium, acero)",
              "Marca propia: mayor margen frente a venta de marcas de terceros",
              "Placero (lanzamiento sept. 2026): nueva vertical de negocio contemplada en el plan",
            ],
          },
        ],
      },
    },
  },
];

export const TOP_BLOCKS = BLOCKS.filter(
  (b) => b.variant !== "cost" && b.variant !== "revenue"
);
export const BOTTOM_BLOCKS = BLOCKS.filter(
  (b) => b.variant === "cost" || b.variant === "revenue"
);

export function getBlock(id: string | null): CanvasBlock | undefined {
  if (!id) return undefined;
  return BLOCKS.find((b) => b.id === id);
}
