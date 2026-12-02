export default function LeadQualifier({ answers }) {

  // ── Midpoints: convierten los buckets del quiz en números estimados ──
  const TICKET_MIDPOINT = {
    '<2.5k':     1750,
    '2.5k-5k':   4000,
    '5k-15k':    8000,   // conservador: evita que un ticket de $5k sin recompra pase como "ticket alto"
    '15k-50k':   35000,
    '50k-150k':  120000,
    '150k+':     200000,
  };

  // Facturación MENSUAL (así se pregunta en el survey)
  const REVENUE_MIDPOINT = {
    '<50k':      30000,
    '50k-100k':  75000,
    '100k-300k': 200000,
    '300k-600k': 450000,
    '600k-1.5m': 1050000,
    '1.5m+':     2000000,
  };

  // Compras por año
  const LTV_MULTIPLIER = {
    '1x':        1,
    '2x':        2,
    '3x':        3,
    '4x+':       5,
    'recurring': 12,
  };

  // Inversión mensual actual en publicidad
  const AD_SPEND_MIDPOINT = {
    'none':   0,
    '<4k':    2000,
    '4k-10k': 7000,
    '10k+':   15000,
  };

  // ── Parámetros de negocio ──
  const MARGIN          = 0.40;  // margen de utilidad estimado del prospecto
  const MAX_SPEND_SHARE = 0.30;  // tope de la utilidad mensual destinada a servicio + pauta
  const AD_SPEND        = 4000;  // pauta mensual mínima del programa

  const PROGRAM_MONTHS     = 3;
  const MIN_CLIENT_VALUE   = 10000; // Ruta 2: valor de un cliente en 90 días
  const TARGET_ROAS        = 3;     // Ruta 3: ROAS mínimo supuesto de su pauta actual (break-even = 1 / MARGIN = 2.5)

  // Programas. `minMonthlyFlow` = flujo mensual en el peor caso (servicio + pauta).
  const PROGRAMS = {
    pulso: {
      name: 'Pulso',
      minMonthlyFlow: 20000, // ~$16k servicio promedio (48k / 3) + $4k pauta
      payments: {
        cash:        { label: 'Contado',              total: 40000, firstPayment: 40000 },
        installments:{ label: '3 pagos (24k/12k/12k)', total: 48000, firstPayment: 24000 },
        msi:         { label: 'TDC hasta 12 MSI',      total: 48000, firstPayment: 4000 },
      },
    },
    notoriovs90: {
      name: 'Notoriovs 90',
      minMonthlyFlow: 8000,  // $4k servicio (24k a 6 MSI) + $4k pauta
      payments: {
        cash:        { label: 'Contado',              total: 18000, firstPayment: 18000 },
        installments:{ label: '3 pagos (12k/6k/6k)',   total: 24000, firstPayment: 12000 },
        msi:         { label: 'TDC 6 MSI',             total: 24000, firstPayment: 4000 },
      },
    },
  };

  // Ventas incrementales al mes para recuperar el flujo mínimo. Arriba de esto: alerta.
  const BREAK_EVEN_SALES_ALERT = 10;

  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-MX') + ' MXN';

  function metrics(a) {
    const revenue = REVENUE_MIDPOINT[a.currentSales];
    if (revenue == null) return null;

    const ticket  = TICKET_MIDPOINT[a.averageTicket] ?? null;
    const mult    = LTV_MULTIPLIER[a.ltv] ?? null;
    const adSpend = AD_SPEND_MIDPOINT[a.adSpend] ?? null;

    const monthlyProfit   = revenue * MARGIN;
    const monthlyCapacity = Math.round(monthlyProfit * MAX_SPEND_SHARE);

    // Valor de un cliente dentro del programa: la primera venta siempre cuenta,
    // las recompras solo si caen dentro de los 90 días.
    const purchasesInProgram = mult != null ? Math.max(1, mult * PROGRAM_MONTHS / 12) : 1;
    const clientValue90 = ticket != null ? Math.round(ticket * purchasesInProgram) : null;

    const annualLTV      = ticket != null && mult != null ? ticket * mult : null;
    const breakEvenSales = ticket != null
      ? Math.ceil(PROGRAMS.notoriovs90.minMonthlyFlow / (ticket * MARGIN))
      : null;

    return {
      revenue,
      monthlyProfit,
      monthlyCapacity,
      ticket,
      mult,
      clientValue90,
      annualLTV,
      adSpend,
      adSpendProfit: adSpend != null ? Math.round(adSpend * TARGET_ROAS * MARGIN) : null,
      breakEvenSales,
    };
  }

  // ── Las 3 rutas de calificación (basta con cumplir una) ──
  const ROUTES = {
    // 1. Flujo: puede pagar con lo que genera cada mes.
    flow: (a, m) => m.monthlyCapacity >= PROGRAMS.notoriovs90.minMonthlyFlow,
    // 2. Valor de cliente: un cliente nuevo paga la inversión dentro de los 90 días.
    clientValue: (a, m) => m.clientValue90 != null && m.clientValue90 >= MIN_CLIENT_VALUE,
    // 3. Pauta: la utilidad que hoy le genera su pauta (a ROAS 3) cubre la pauta del programa.
    adSpend: (a, m) => m.adSpendProfit != null && m.adSpendProfit >= AD_SPEND,
  };

  // Sugiere la forma de pago más conveniente que el flujo del prospecto aguanta
  // en el primer mes (primer pago + pauta). Si no alcanza ninguna, MSI.
  function suggestPayment(program, m) {
    for (const key of ['cash', 'installments', 'msi']) {
      const option = program.payments[key];
      if (m.monthlyCapacity >= option.firstPayment + AD_SPEND) {
        return { key, ...option };
      }
    }
    return { key: 'msi', ...program.payments.msi };
  }

  function buildFlags(a, m, routes) {
    const flags = [];
    if (a.salesTeam === 'solo') {
      flags.push('Capacidad de cierre limitada: validar en llamada quién atiende y cierra los leads.');
    }
    if (a.customerType === 'transactional') {
      flags.push('Modelo transaccional: confirmar que aplica captación filtrada y no más bien contenido o reseñas.');
      if (a.ltv === '1x') {
        flags.push('Transaccional sin recompra: el retorno depende 100% del volumen de ventas nuevas.');
      }
    }
    if (a.customerType === 'mixed') {
      flags.push('Modelo mixto: confirmar de dónde viene la mayoría del ingreso.');
    }
    if (m.breakEvenSales != null && m.breakEvenSales > BREAK_EVEN_SALES_ALERT) {
      flags.push(`Necesita ~${m.breakEvenSales} ventas incrementales/mes para recuperar la inversión mínima: validar volumen y capacidad de atención.`);
    }
    if (!routes.includes('flow')) {
      if (routes.includes('clientValue')) {
        flags.push(`Calificado por valor de cliente (${fmt(m.clientValue90)} en 90 días), no por flujo (capacidad ${fmt(m.monthlyCapacity)}/mes): validar cómo cubre ${fmt(PROGRAMS.notoriovs90.minMonthlyFlow)}/mes mientras cierra la primera venta.`);
      }
      if (routes.includes('adSpend')) {
        flags.push(`Ya invierte ~${fmt(m.adSpend)}/mes en pauta, aunque su flujo estimado es bajo: validar si puede redirigir ese presupuesto.`);
      }
    }
    return flags;
  }

  function getQualificationResult(a) {
    const m = metrics(a);
    if (!m) {
      return {
        status: 'needs_info',
        reason: 'missing_data',
        routes: [],
        tier: null,
        payment: null,
        message: 'Falta la facturación mensual para calificar.',
        metrics: null,
        flags: [],
      };
    }

    const routes = Object.keys(ROUTES).filter((key) => ROUTES[key](a, m));
    const flags  = buildFlags(a, m, routes);

    if (routes.length === 0) {
      return {
        status: 'disqualified',
        reason: 'no_route',
        routes,
        tier: null,
        payment: null,
        message: `No cumple ninguna ruta. Capacidad mensual ${fmt(m.monthlyCapacity)} (mínimo ${fmt(PROGRAMS.notoriovs90.minMonthlyFlow)}), valor de cliente en 90 días ${m.clientValue90 != null ? fmt(m.clientValue90) : 'N/D'} (mínimo ${fmt(MIN_CLIENT_VALUE)}), utilidad de su pauta actual a ROAS ${TARGET_ROAS} ${m.adSpendProfit != null ? fmt(m.adSpendProfit) : 'N/D'} (mínimo ${fmt(AD_SPEND)}).`,
        metrics: m,
        flags,
      };
    }

    // Pulso solo por flujo; las rutas 2 y 3 abren la puerta a Notoriovs 90.
    const program = m.monthlyCapacity >= PROGRAMS.pulso.minMonthlyFlow
      ? PROGRAMS.pulso
      : PROGRAMS.notoriovs90;
    const payment = suggestPayment(program, m);

    return {
      status: 'qualified',
      reason: routes[0],
      routes,
      tier: program.name,
      payment,
      message: `Prospecto calificado (${routes.join(' + ')}). Programa sugerido: ${program.name} (${payment.label}). Capacidad mensual estimada ${fmt(m.monthlyCapacity)}.`,
      metrics: m,
      flags,
    };
  }

  return getQualificationResult(answers);
}
