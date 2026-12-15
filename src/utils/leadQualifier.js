export default function LeadQualifier({ answers }) {

  // ── Midpoints: convierten los buckets del quiz en números estimados ──
  const TICKET_MIDPOINT = {
    '<2.5k':     1750,
    '2.5k-5k':   4000,
    '5k-20k':    8000,   // conservador: evita que un ticket de $5k sin recompra pase como "ticket alto"
    '20k-50k':   35000,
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

  // ── Parámetros de negocio ──
  const MARGIN          = 0.40;  // margen de utilidad estimado del prospecto
  const MAX_SPEND_SHARE = 0.30;  // tope de la utilidad mensual destinada a servicio + pauta
  const AD_SPEND        = 4000;  // pauta mensual mínima del programa

  const MIN_CLIENT_VALUE = 10000; // Ruta 2: una sola venta paga la inversión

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

  // ── Filtros duros (avatar declarado en el home) ──
  // Industrias fuera del avatar, sin importar sus números.
  const EXCLUDED_VERTICALS = ['restaurants'];
  // Facturación mensual mínima. Debajo solo pasa si vende alto valor (ticket > $20k).
  const MIN_REVENUE_BUCKET_EXCEPTIONS = ['20k-50k', '50k-150k', '150k+'];

  // Sin presupuesto hoy: solo podría pagar con lo que genere el programa.
  // `needsToRaise` ("primero tendría que vender o cobrar") se retiró: lo elegían negocios
  // de más de $100k por flujo normal de caja. Se conserva para leads anteriores.
  const NO_BUDGET_ANSWERS = ['dependsOnResults', 'notNow', 'needsToRaise'];

  function hardFilter(a) {
    if (NO_BUDGET_ANSWERS.includes(a.investment)) {
      return {
        reason: 'no_budget',
        message: 'No cuenta hoy con la inversión del programa ($24k a $48k MXN + $4k/mes de pauta).',
      };
    }
    if (EXCLUDED_VERTICALS.includes(a.businessVertical)) {
      return {
        reason: 'excluded_vertical',
        message: 'Restaurante / cafetería / bar: fuera del avatar.',
      };
    }
    if (a.currentSales === '<50k' && !MIN_REVENUE_BUCKET_EXCEPTIONS.includes(a.averageTicket)) {
      return {
        reason: 'low_revenue',
        message: 'Factura menos de $50,000 MXN/mes y su ticket no supera $20,000 MXN: fuera del avatar.',
      };
    }
    return null;
  }

  // Ventas incrementales al mes para recuperar el flujo mínimo. Arriba de esto: alerta.
  const BREAK_EVEN_SALES_ALERT = 10;

  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-MX') + ' MXN';

  function metrics(a) {
    const revenue = REVENUE_MIDPOINT[a.currentSales];
    if (revenue == null) return null;

    const ticket = TICKET_MIDPOINT[a.averageTicket] ?? null;

    const monthlyProfit   = revenue * MARGIN;
    const monthlyCapacity = Math.round(monthlyProfit * MAX_SPEND_SHARE);

    const breakEvenSales = ticket != null
      ? Math.ceil(PROGRAMS.notoriovs90.minMonthlyFlow / (ticket * MARGIN))
      : null;

    return {
      revenue,
      monthlyProfit,
      monthlyCapacity,
      ticket,
      breakEvenSales,
    };
  }

  // ── Las 2 rutas de calificación (basta con cumplir una) ──
  const ROUTES = {
    // 1. Flujo: puede pagar con lo que genera cada mes.
    flow: (a, m) => m.monthlyCapacity >= PROGRAMS.notoriovs90.minMonthlyFlow,
    // 2. Ticket: una sola venta paga la inversión.
    clientValue: (a, m) => m.ticket != null && m.ticket >= MIN_CLIENT_VALUE,
  };

  // Sugiere la forma de pago más conveniente que el flujo del prospecto aguanta
  // en el primer mes (primer pago + pauta). Si no alcanza ninguna, MSI.
  function suggestPayment(program, m, a) {
    // Si pidió pagos o MSI, no se le sugiere contado.
    const keys = a.investment === 'installments' ? ['installments', 'msi'] : ['cash', 'installments', 'msi'];
    for (const key of keys) {
      const option = program.payments[key];
      if (m.monthlyCapacity >= option.firstPayment + AD_SPEND) {
        return { key, ...option };
      }
    }
    return { key: 'msi', ...program.payments.msi };
  }

  function buildFlags(a, m, routes) {
    const flags = [];
    if (a.investment === 'awaitingPayment') {
      flags.push('Está esperando un pago para invertir: confirmar para cuándo lo tiene y agendar el diagnóstico cerca de esa fecha.');
    }
    if (a.decisionMaker === 'partner') {
      flags.push('Decide con su socio(a): confirmar que esté en la llamada.');
    }
    if (a.decisionMaker === 'approval') {
      flags.push('Necesita aprobación de alguien más: identificar quién decide e invitarlo a la llamada.');
    }
    if (a.customerType === 'transactional') {
      flags.push('Modelo transaccional: confirmar que aplica captación filtrada y no más bien contenido o reseñas.');
    }
    if (a.customerType === 'mixed') {
      flags.push('Modelo mixto: confirmar de dónde viene la mayoría del ingreso.');
    }
    if (m.breakEvenSales != null && m.breakEvenSales > BREAK_EVEN_SALES_ALERT) {
      flags.push(`Necesita ~${m.breakEvenSales} ventas incrementales/mes para recuperar la inversión mínima: validar volumen y capacidad de atención.`);
    }
    if (!routes.includes('flow') && routes.includes('clientValue')) {
      flags.push(`Calificado por ticket (${fmt(m.ticket)}), no por flujo (capacidad ${fmt(m.monthlyCapacity)}/mes): validar cómo cubre ${fmt(PROGRAMS.notoriovs90.minMonthlyFlow)}/mes mientras cierra la primera venta.`);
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

    const excluded = hardFilter(a);
    if (excluded) {
      return {
        status: 'disqualified',
        reason: excluded.reason,
        routes: [],
        tier: null,
        payment: null,
        message: excluded.message,
        metrics: m,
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
        message: `No cumple ninguna ruta. Capacidad mensual ${fmt(m.monthlyCapacity)} (mínimo ${fmt(PROGRAMS.notoriovs90.minMonthlyFlow)}), ticket ${m.ticket != null ? fmt(m.ticket) : 'N/D'} (mínimo ${fmt(MIN_CLIENT_VALUE)}).`,
        metrics: m,
        flags,
      };
    }

    // Pulso solo por flujo; la ruta 2 abre la puerta a Notoriovs 90.
    const program = m.monthlyCapacity >= PROGRAMS.pulso.minMonthlyFlow
      ? PROGRAMS.pulso
      : PROGRAMS.notoriovs90;
    const payment = suggestPayment(program, m, a);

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
