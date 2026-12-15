'use client';
import { useForm, FormProvider } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { setCookie, getCookie } from 'cookies-next';
import fbEvent from '@/services/fbEvents';
import { info } from '../../../info';
import LeadQualifier from '@/utils/leadQualifier';
import StepRenderer from '@/components/stepRenderer';
import { motion, AnimatePresence } from 'framer-motion';

export const formSteps = [
  {
    name: 'businessVertical',
    title: '¿En qué industria opera tu empresa?',
    description: 'Prometo hacer esto lo más rápido posible. Selecciona una.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: 'realEstate', label: 'Bienes Raíces / Construcción'},
      {value: 'professionalServices', label: 'Servicios Profesionales'},
      {value: 'medical', label: 'Salud / Médico / Dental'},
      {value: 'finance', label: 'Créditos / Seguros / Inversiones'},
      {value: 'industrial', label: 'Industria / Manufactura'},
      {value: 'technology', label: 'Tech / Software / SaaS'},
      {value: 'retail', label: 'Comercio (físico o en línea)'},
      {value: 'restaurants', label: 'Restaurantes / Cafeterías / Bares'},
      {value: 'hospitality', label: 'Hotelería / Turismo / Eventos'},
      {value: 'foodProducts', label: 'Alimentos y bebidas (producción o distribución)'},
      {value: 'education', label: 'Educación / Formación'},
      {value: 'other', label: 'Otro'},
    ],
    cols: 1,
  },
  {
    name: 'customerType',
    title: '¿A quién le vendes?',
    description: 'La pregunta clave. Piensa de dónde viene la mayoría de tu dinero.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: 'b2b', label: 'A otros negocios (distribución o servicios)'},
      {
        value: 'highTicketConsumer',
        label: 'A personas que lo piensan antes de comprar (casa, tratamiento, curso)',
      },
      {value: 'transactional', label: 'A consumidor final que compra por impulso o en mostrador'},
      {value: 'mixed', label: 'Es una mezcla pareja, no sabría cuál pesa más'},
    ],
    cols: 1,
  },
  {
    name: 'mainPain',
    title: '¿Qué es lo que más te pesa hoy de tus ventas?',
    description: 'Escoge la que más te quite el sueño.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: 'referrals', label: 'Dependo de recomendaciones y no sé cuántos clientes llegarán el próximo mes'},
      {value: 'lowQuality', label: 'Me llegan prospectos, pero la mayoría son curiosos que no compran'},
      {value: 'burned', label: 'Ya invertí en anuncios o agencias y no vi un retorno claro'},
      {value: 'noVolume', label: 'Tengo capacidad para atender más clientes, pero no me llegan'},
      {value: 'closing', label: 'Me llegan buenos prospectos, pero se me caen antes de cerrar'},
    ],
    cols: 1,
  },
  {
    name: 'currentSales',
    title: '¿Cuánto factura tu empresa al mes, aproximadamente?',
    description: 'Esto me ayuda a medir el potencial de escalabilidad.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: '<50k', label: 'Menos de $50,000 MXN'},
      {value: '50k-100k', label: '$50,000 a $100,000 MXN'},
      {value: '100k-300k', label: '$100,000 a $300,000 MXN'},
      {value: '300k-600k', label: '$300,000 a $600,000 MXN'},
      {value: '600k-1.5m', label: '$600,000 a $1,500,000 MXN'},
      {value: '1.5m+', label: 'Más de $1,500,000 MXN'},
    ],
    cols: 1,
  },
  {
    name: 'averageTicket',
    title: '¿Cuál es el valor promedio de cada venta que cierras?',
    description: 'Me ayuda a calcular el retorno potencial de tener un sistema de cierre.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: '<2.5k', label: 'Menos de $2,500 MXN'},
      {value: '2.5k-5k', label: '$2,500 a $5,000 MXN'},
      {value: '5k-20k', label: '$5,000 a $20,000 MXN'},
      {value: '20k-50k', label: '$20,000 a $50,000 MXN'},
      {value: '50k-150k', label: '$50,000 a $150,000 MXN'},
      {value: '150k+', label: 'Más de $150,000 MXN'},
    ],
    cols: 1,
  },
  {
    name: 'investment',
    // {{mainPain}} se reemplaza con MAIN_PAIN_PHRASES según la respuesta del paso `mainPain`.
    title: 'En caso de que resolvamos tu problema de {{mainPain}} y nuestro sistema te haga 100% sentido, ¿cuentas con la capacidad de invertir de $24,000 a $48,000 MXN?',
    description: 'Puedes pagarlo de contado, en 3 pagos o a meses sin intereses.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: 'ready', label: 'Sí, puedo invertir en ese rango'},
      {value: 'installments', label: 'Sí, en pagos o a meses sin intereses'},
      {value: 'awaitingPayment', label: 'Sí, en cuanto me caiga un pago que estoy esperando'},
      {value: 'dependsOnResults', label: 'Solo podría pagarlo con las ventas nuevas que me generen'},
      {value: 'notNow', label: 'Ahorita no'},
    ],
    cols: 1,
  },
  {
    name: 'decisionMaker',
    title: '¿Quién toma la decisión de invertir?',
    description: 'Para que la llamada sea con quien decide.',
    type: 'radio',
    inputOptions: {required: 'Selecciona una opción'},
    options: [
      {value: 'me', label: 'Solo yo'},
      {value: 'partner', label: 'Lo decido con mi socio(a) y puede estar en la llamada'},
      {value: 'approval', label: 'Necesito la aprobación de alguien más'},
    ],
    cols: 1,
  },
  {
    name: 'about',
    title: '¿Qué vendes?',
    type: 'textarea',
    description: 'Descríbeme brevemente qué vendes y quién es tu cliente típico. Es opcional, pero me ayuda a llegar preparado a la llamada.',
    placeholder:
      'Ej. Somos una constructora que desarrolla proyectos residenciales en Guadalajara. Nuestros clientes son familias de nivel medio-alto buscando casa propia.',
    cols: 6,
  },
];

// Cómo se nombra cada `mainPain` dentro de "tu problema de ___".
const MAIN_PAIN_PHRASES = {
  referrals: 'depender de recomendaciones',
  lowQuality: 'que te lleguen puros curiosos',
  burned: 'no ver un retorno claro',
  noVolume: 'que no te lleguen suficientes clientes',
  closing: 'que se te caigan los prospectos antes de cerrar',
};

const resolveStep = (step, values) =>
  step.title?.includes('{{mainPain}}')
    ? {...step, title: step.title.replace('{{mainPain}}', MAIN_PAIN_PHRASES[values.mainPain] ?? 'ventas')}
    : step;

// Versión ligera de formSteps para el webhook
const stripHtml = (s) =>
  typeof s === 'string' ? s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').trim() : s;

const COMPACT_FORM_STEPS = formSteps.map(({name, title, description, type, options}) => ({
  name,
  title: stripHtml(title),
  description: stripHtml(description),
  type,
  ...(options && {options: options.map(({value, label}) => ({value, label: stripHtml(label)}))}),
}));

export default function Survey() {
  const [formStep, setFormStep] = useState(0);
  const [inputError, setInputError] = useState(null);
  const [sending, setSending] = useState(false);
  const methods = useForm({mode: 'all'});
  const {
    register,
    handleSubmit,
    setError,
    formState: {errors},
    getValues,
  } = methods;
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const id = searchParams.get('id');
    const lead = getCookie('lead');

    if (!lead || lead === 'null' || Object.keys(lead).length === 0) {
      if (!id) {
        router.push('/#contact');
      } else {
        setCookie('lead', {...lead, id});
      }
    }

    formSteps.map((fs) => setError(fs.name, {}));
  }, [router, searchParams, setError]);

  const handlePartialSubmit = async (tier) => {
    let redirected = false;
    try {
      setSending(true);
      const dataSoFar = getValues();
      const lead = getCookie('lead');
      const _fbc = getCookie('_fbc');
      const _fbp = getCookie('_fbp');
      const {id, email, phone, fullName} = JSON.parse(lead || '{}');

      const payload = {
        ...dataSoFar,
        id,
        fullName,
        email,
        phone,
        tier,
        _fbc,
        _fbp,
        formSteps: COMPACT_FORM_STEPS,
      };

      await fetch(info.surveyWebhook, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {'Content-Type': 'application/json'},
      });

      fbEvent('Lead', {email, phone, externalID: id, fbc: _fbc, fbp: _fbp});
      redirected = true;
      router.push('/thankyou');
    } catch (e) {
      console.error('Partial submit failed', e);
    } finally {
      // Si redirige, se deja el botón deshabilitado para evitar doble envío.
      if (!redirected) setSending(false);
    }
  };

  const onSubmit = async (data) => {
    let redirected = false;
    try {
      setSending(true);
      const leadRaw = getCookie('lead');
      const _fbc = getCookie('_fbc');
      const _fbp = getCookie('_fbp');

      if (!leadRaw) {
        console.error('❌ No se encontró cookie lead');
        return;
      }

      let parsedLead;
      try {
        parsedLead = JSON.parse(leadRaw);
      } catch (err) {
        console.error('❌ Error al parsear cookie lead:', err);
        return;
      }

      const {id, email, phone, fullName} = parsedLead;

      const leadQA = LeadQualifier({answers: data});
      const {status} = leadQA;

      const payload = {
        ...data,
        id,
        fullName,
        email,
        phone,
        leadQA,
        _fbc,
        _fbp,
        formSteps: COMPACT_FORM_STEPS,
      };
      console.log('PAYLOAD', payload);

      const redirectURL = status === 'qualified' ? '/thankyou' : '/mapa-de-numeros';

      const res = await fetch(info.surveyWebhook, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!res.ok) {
        console.error('❌ Error en el fetch', res.status);
        return;
      }

      status === 'qualified'
        ? fbEvent('Lead', { email, phone, externalID: id, fbc: _fbc, fbp: _fbp })
        : fbEvent('Not Elegible', {phone, email, externalID: id,  fbc: _fbc, fbp: _fbp});

      redirected = true;
      router.push(redirectURL);
    } catch (error) {
      console.error('❌ Error en onSubmit:', error);
    } finally {
      // Si redirige, se deja el botón deshabilitado para evitar doble envío.
      if (!redirected) setSending(false);
    }
  };

  const handleNext = async () => {
    const currentStep = formSteps[formStep];
    const formStepName = currentStep.name;

    const valid = await methods.trigger(formStepName);
    if (!valid) {
      setInputError(formStep);
      return;
    }

    setInputError(null);
    window.scrollTo(0, 0);

    if (formStep < formSteps.length - 1) {
      setFormStep(formStep + 1);
    } else {
      await handleSubmit(onSubmit)();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    if (e.target.tagName === 'TEXTAREA') return;
    e.preventDefault();
    handleNext();
  };

  return (
    <div className="relative flex flex-grow pointer-events-none">
      <div className="container !p-0 flex flex-col flex-grow items-center pointer-events-auto touch-auto">
        <div className="survey-card">
          <div className="w-full absolute left-0 top-0 bg-gray-100">
            <div className={`h-4 bg-brand-1`} style={{width: `${((formStep + 1) / formSteps.length) * 100}%`}}/>
          </div>
          <p className="-ft-1">{formStep + 1}/{formSteps.length}</p>
          <FormProvider {...methods}>
            <form
              className="flex flex-col flex-grow pt-12"
              onSubmit={handleSubmit(onSubmit)}
              onKeyDown={handleKeyDown}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={formStep} // importante para animaciones entre pasos
                  initial={{opacity: 0, x: 100}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -100}}
                  transition={{duration: 0.4, ease: 'easeInOut'}}
                >
                  <StepRenderer
                    step={resolveStep(formSteps[formStep], getValues())}
                    index={formStep}
                    currentStep={formStep}
                    errors={errors}
                    inputError={inputError}
                    errorMessage={errors[formSteps[formStep]?.name]?.message}
                    register={register}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="fixed bottom-0 inset-x-0 bg-white mt-auto border-t p-8">
                <div className="max-w-[80rem] flex justify-between w-full mx-auto">
                  <button
                    type="button"
                    onClick={() => setFormStep(formStep - 1)}
                    className="!bg-transparent border-none hover:text-brand-1 disabled:text-gray-100"
                    disabled={formStep <= 0}
                  >←
                  </button>
                  <button
                    type="button"
                    disabled={sending}
                    onClick={() => handleNext()}
                    className="mt-auto"
                  >
                    {sending && <span className="animate-spin mr-4">+</span>}
                    {formStep + 1 === formSteps.length ? 'Agendar cita' : sending ? 'Abriendo Calendario' : 'Siguiente'}
                  </button>
                </div>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
}