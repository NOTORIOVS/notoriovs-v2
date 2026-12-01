import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Términos y Condiciones',
  description: 'Condiciones de uso del sitio y de los servicios Pulso y Notoriovs 90 de Notoriovs Studio, incluida la Garantía de Prospectos Perfilados.',
  alternates: {canonical: '/terms-and-conditions'},
};

const PRIVACY_URL = '/privacy-notice';

export default function TermsAndConditions() {
  return (
    <div className="container py-40 text-block terms-conditions">
      <h1>Términos y Condiciones</h1>
      <p><strong>Última actualización:</strong> <time dateTime="2026-11-30">30 de noviembre de 2026</time></p>

      <p>Estos Términos y Condiciones aplican al uso del sitio notoriovs.com (el &quot;Sitio&quot;) y a la contratación
        de los servicios de Notoriovs Studio (&quot;Notoriovs&quot;). Léelos antes de agendar una sesión o contratar.</p>
      <p>Si tienes una propuesta o un contrato firmado con Notoriovs, lo que diga ese documento prevalece sobre estos
        términos en lo que sea distinto.</p>

      <h2 id="quienes-somos">1. Quiénes somos</h2>
      <p>Notoriovs Studio es una firma de adquisición de clientes con sede en Guadalajara, Jalisco, México. Manejamos
        anuncios en Meta (Facebook e Instagram) para negocios y medimos cada paso hasta la venta.</p>
      <ul>
        <li><strong>Dirección:</strong> Montreal 1071, colonia Providencia, Guadalajara, Jalisco, México.</li>
        <li><strong>Correo:</strong> <a href="mailto:info@notoriovs.com">info@notoriovs.com</a></li>
        <li><strong>Teléfono:</strong> <a href="tel:+523317904027">+52 33 1790 4027</a></li>
      </ul>

      <h2 id="definiciones">2. Definiciones</h2>
      <ul>
        <li><strong>Cliente:</strong> la persona física con actividad empresarial o la empresa que contrata un
          Servicio.</li>
        <li><strong>Servicio:</strong> cualquiera de los servicios de Notoriovs, como <strong>Pulso</strong> o{' '}
          <strong>Notoriovs 90</strong>.</li>
        <li><strong>Propuesta:</strong> el documento que Notoriovs entrega al Cliente con el alcance, el precio y las
          condiciones particulares de su Servicio.</li>
        <li><strong>Pauta:</strong> el dinero que el Cliente paga directamente a Meta para que sus anuncios se muestren.
          No forma parte del precio de ningún Servicio.</li>
        <li><strong>Pauta Mínima:</strong> el monto mensual de Pauta que el Cliente debe mantener activo para que Pulso
          opere y su garantía aplique. Se establece en la Propuesta y es desde $6,000 MXN al mes.</li>
        <li><strong>Pauta Sugerida:</strong> en Notoriovs 90, el monto mensual de Pauta que Notoriovs recomienda. El
          Cliente decide cuánto invertir.</li>
        <li><strong>Formulario:</strong> el cuestionario que responde quien ve los anuncios y que separa a los curiosos
          de los posibles compradores.</li>
        <li><strong>Prospecto Perfilado:</strong> alguien que respondió el Formulario completo, cumple con el perfil de
          cliente acordado (por ejemplo: ticket, zona o tipo de empresa) y dejó datos de contacto válidos. Un mensaje
          de &quot;¿precio?&quot; no cuenta. Tampoco cuentan los registros duplicados, falsos o con datos de contacto
          inválidos.</li>
        <li><strong>CRM:</strong> la herramienta donde el Cliente recibe y consulta a sus prospectos, con aviso a su
          celular.</li>
        <li><strong>Tablero:</strong> el dashboard en tiempo real donde el Cliente consulta su inversión en Pauta, sus
          prospectos y cuánto le cuesta cada uno.</li>
        <li><strong>Fecha de Inicio:</strong> el día en que Notoriovs comienza a trabajar en el proyecto del Cliente.
          Notoriovs la confirma por correo.</li>
        <li><strong>Fecha de Encendido:</strong> el día en que la primera campaña del Cliente queda publicada y
          entregando anuncios en Meta.</li>
      </ul>

      <h2 id="uso-del-sitio">3. Uso del Sitio</h2>
      <p><strong>3.1.</strong> El contenido del Sitio es informativo. Los precios, alcances y condiciones que aplican a
        cada Cliente son los de su Propuesta.</p>
      <p><strong>3.2.</strong> Los casos de negocio y testimonios del Sitio son resultados reales de otros clientes,
        publicados con su permiso. Cada negocio es distinto, y no representan una promesa de resultados para ti.</p>
      <p><strong>3.3.</strong> Al responder el cuestionario del Sitio, aceptas que Notoriovs use tus respuestas para
        saber si te puede ayudar, asignarte una sesión y contactarte. El tratamiento de tus datos se rige por
        nuestro <Link href={PRIVACY_URL} className="underline">Aviso de Privacidad</Link>.</p>
      <p><strong>3.4.</strong> Los textos, diseños, logotipos y materiales del Sitio son propiedad de Notoriovs o se usan
        con permiso. No puedes copiarlos ni usarlos con fines comerciales sin autorización por escrito.</p>
      <p><strong>3.5.</strong> El Sitio puede tener enlaces a páginas de terceros. Notoriovs no es responsable de su
        contenido ni de sus prácticas.</p>

      <h2 id="sesion-de-numeros">4. La sesión de números</h2>
      <p><strong>4.1.</strong> La sesión de números es gratuita y sin compromiso para los negocios que califican en el
        cuestionario. En ella revisamos tus números y te decimos si te podemos ayudar y con qué Servicio.</p>
      <p><strong>4.2.</strong> Notoriovs puede declinar trabajar con un negocio si considera que no hay una oportunidad
        real de darle resultados. Si es así, te lo dice de frente.</p>
      <p><strong>4.3.</strong> Notoriovs puede ofrecer otras sesiones con costo. En ese caso, el precio se informa antes
        de agendar.</p>
      <p><strong>4.4.</strong> Lo que se platica en la sesión es una orientación general. Solo lo que queda por escrito
        en la Propuesta obliga a Notoriovs.</p>

      <h2 id="servicios">5. Nuestros servicios</h2>
      <p><strong>5.1. Pulso.</strong> Servicio para negocios que pueden sostener una operación continua. Incluye el
        armado inicial (estrategia, formulario, anuncios, CRM y Tablero, entre otros entregables) y la operación
        mensual de las campañas en Meta. Incluye la Garantía de Prospectos Perfilados de la{' '}
        <a href="#garantia" className="underline">sección 9</a>.</p>
      <p><strong>5.2. Notoriovs 90.</strong> Programa de 90 días para que los anuncios del Cliente dejen de traer
        curiosos y el Cliente sepa cuánto le cuesta cada prospecto. No incluye garantía de prospectos.</p>
      <p><strong>5.3.</strong> El alcance detallado de cada Servicio (entregables, número de anuncios, sesiones y
        reportes) se describe en la Propuesta.</p>
      <p><strong>5.4.</strong> Salvo que la Propuesta diga otra cosa, ningún Servicio incluye:</p>
      <ul>
        <li>Garantía de ventas, citas o retorno sobre la inversión.</li>
        <li>Seguimiento, atención o cierre de los prospectos. Eso lo hace el Cliente.</li>
        <li>Anuncios en canales fuera de Meta (Google, TikTok, LinkedIn u otros).</li>
        <li>El pago de la Pauta.</li>
        <li>Cualquier entregable que no aparezca en la Propuesta. Si el Cliente lo solicita, se cotiza por
          separado.</li>
      </ul>

      <h2 id="precios-y-pagos">6. Precios, pagos y facturación</h2>
      <p><strong>6.1.</strong> Los precios de cada Servicio se informan en la Propuesta, en pesos mexicanos y más
        IVA.</p>
      <p><strong>6.2.</strong> Según el Servicio, Notoriovs puede ofrecer pago de contado, parcialidades o meses sin
        intereses. Las formas de pago disponibles, sus montos y sus fechas se indican en la Propuesta. Los meses sin
        intereses dependen del banco emisor de la tarjeta y de la plataforma de pago.</p>
      <p><strong>6.3.</strong> Primero se cobra y luego se trabaja. El trabajo inicia cuando se acredita el primer
        pago.</p>
      <p><strong>6.4.</strong> En Pulso, el armado inicial es un pago único. La mensualidad corre desde la Fecha de
        Encendido, no desde la firma.</p>
      <p><strong>6.5.</strong> Si un pago no se cubre en la fecha acordada, Notoriovs puede pausar el Servicio después
        de 5 días naturales de aviso. Durante la pausa no corren los plazos de la garantía, y en Notoriovs 90 la pausa
        no extiende el periodo de 90 días.</p>
      <p><strong>6.6.</strong> Notoriovs emite factura (CFDI) por cada pago recibido. El Cliente debe proporcionar sus
        datos fiscales antes del primer pago.</p>

      <h2 id="pauta">7. La Pauta</h2>
      <p><strong>7.1.</strong> La Pauta la paga el Cliente directamente a Meta, con su propio método de pago. Notoriovs
        nunca recibe ni administra ese dinero, y Meta la factura directamente al negocio del Cliente.</p>
      <p><strong>7.2.</strong> En Pulso, la Pauta Mínima es un requisito de operación. Si no está activa, el Servicio
        no inicia o se pausa, y la garantía no aplica.</p>
      <p><strong>7.3.</strong> En Notoriovs 90, Notoriovs comunica una Pauta Sugerida antes de contratar. Invertir
        menos puede dar menos resultados de los esperados.</p>

      <h2 id="compromisos-del-cliente">8. Qué le toca al Cliente</h2>
      <p>Para que el Servicio funcione, el Cliente se compromete a:</p>
      <ol>
        <li>Dar a Notoriovs acceso a su cuenta publicitaria de Meta, su página de Facebook y su cuenta de Instagram en
          un máximo de 3 días hábiles a partir de la Fecha de Inicio.</li>
        <li>Asistir a la junta inicial y entregar el material disponible (fotos, videos, logotipo, información de
          productos o servicios y precios) en un máximo de 5 días hábiles a partir de la Fecha de Inicio.</li>
        <li>Aprobar o pedir cambios a los anuncios y al Formulario en un máximo de 3 días hábiles desde que Notoriovs
          los envía.</li>
        <li>No pausar, modificar ni crear campañas en su cuenta de Meta sin acuerdo con Notoriovs.</li>
        <li>Mantener activo su método de pago en Meta.</li>
        <li>Atender a sus prospectos en el tiempo acordado y registrar en el CRM qué pasó con cada uno (contactado,
          cotizado, ganado o perdido).</li>
        <li>Garantizar que tiene los derechos de uso de todo el material que entrega (fotos, videos, música, marcas,
          testimonios) y que su oferta cumple con la ley y con las políticas publicitarias de Meta.</li>
      </ol>
      <p>Los retrasos del Cliente en accesos, material o aprobaciones no extienden los plazos del Servicio.</p>

      <h2 id="garantia">9. Garantía de Prospectos Perfilados (solo Pulso)</h2>
      <p><strong>9.1. Qué se garantiza.</strong> En la sesión de números, Notoriovs calcula el número mínimo de
        Prospectos Perfilados que el Cliente recibirá en sus primeros 90 días contados desde la Fecha de Encendido (el
        &quot;Mínimo Garantizado&quot;). El cálculo usa la Pauta del Cliente y el historial de Notoriovs en su
        industria. El Mínimo Garantizado queda por escrito en la Propuesta o el contrato.</p>
      <p><strong>9.2. Qué pasa si no se alcanza.</strong> Si al terminar esos 90 días el Cliente recibió menos
        Prospectos Perfilados que el Mínimo Garantizado, Notoriovs sigue operando sin cobrar la mensualidad hasta
        completarlos, por hasta 2 meses.</p>
      <p><strong>9.3. Qué no cubre.</strong> La garantía cubre la mensualidad, no el pago único de armado. Durante el
        periodo sin mensualidad, el Cliente sigue pagando la Pauta a Meta. La garantía no da derecho a reembolso.</p>
      <p><strong>9.4. Cuándo no aplica.</strong> La garantía no aplica si:</p>
      <ul>
        <li>La Pauta baja de la Pauta Mínima o se suspende.</li>
        <li>El Cliente no aprueba materiales en 3 días hábiles.</li>
        <li>El Cliente pausa, modifica o crea campañas sin acuerdo con Notoriovs.</li>
        <li>El Cliente no registra el estado de sus prospectos o no los atiende en el tiempo acordado.</li>
        <li>La cuenta publicitaria, la página o el método de pago del Cliente tienen restricciones o bloqueos de Meta
          que no causó Notoriovs.</li>
        <li>Existe un adeudo vencido del Cliente con Notoriovs.</li>
      </ul>
      <p><strong>9.5.</strong> Notoriovs no garantiza ventas. Las ventas dependen de cómo atiende y cierra el equipo del
        Cliente, y eso no lo controla Notoriovs.</p>

      <h2 id="resultados">10. Resultados</h2>
      <p>Notoriovs trabaja para que los anuncios del Cliente atraigan prospectos filtrados y para que el Cliente sepa
        cuánto le cuesta cada uno. Fuera de la garantía de la{' '}
        <a href="#garantia" className="underline">sección 9</a>, <strong>Notoriovs no garantiza un número de
          prospectos, citas o ventas</strong>, porque los resultados dependen de factores que no controla por completo:
        la Pauta invertida, la oferta y el precio del Cliente, la competencia, las decisiones de Meta y la forma en que
        el Cliente atiende a sus prospectos.</p>

      <h2 id="duracion-y-cancelacion">11. Duración, continuidad y cancelación</h2>
      <p><strong>11.1. Pulso.</strong> No tiene plazo forzoso. Opera mes a mes y el Cliente puede cancelar avisando por
        escrito con al menos 15 días naturales de anticipación a su siguiente pago, sin penalización. El mes ya pagado y
        el pago único de armado no se reembolsan, porque ese trabajo ya quedó hecho.</p>
      <p><strong>11.2. Notoriovs 90.</strong> Dura 90 días naturales desde la Fecha de Inicio. Al terminar, el Cliente
        elige:</p>
      <table className="w-full my-6 text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-400">
            <th className="py-2 pr-4">Opción</th>
            <th className="py-2">Qué pasa</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-dashed border-gray-400 align-top">
            <td className="py-2 pr-4 font-bold">Terminar</td>
            <td className="py-2">Sin costo. Recibe su reporte final y su lista de prospectos.</td>
          </tr>
          <tr className="border-b border-dashed border-gray-400 align-top">
            <td className="py-2 pr-4 font-bold">Continuar</td>
            <td className="py-2">El mismo Servicio, mes a mes y sin plazo forzoso, con el precio indicado en la
              Propuesta.</td>
          </tr>
          <tr className="align-top">
            <td className="py-2 pr-4 font-bold">Pasar a Pulso</td>
            <td className="py-2">Solo si los números del negocio lo sostienen. Se rige por las condiciones de Pulso.</td>
          </tr>
        </tbody>
      </table>
      <p>Si el Cliente no comunica su decisión por escrito antes del día 90, se entiende que elige{' '}
        <strong>Terminar</strong>. Notoriovs no hace cargos de continuación sin autorización expresa del Cliente. En la
        opción Continuar, el Cliente puede cancelar con 15 días naturales de aviso, sin penalización.</p>
      <p><strong>11.3. Reembolsos en Notoriovs 90.</strong> El Cliente puede cancelar antes de la junta inicial y
        recibir el reembolso de lo pagado, menos las comisiones de la plataforma de pago, si avisa por escrito dentro de
        los 3 días naturales siguientes a su primer pago. Después de la junta inicial o de iniciado el trabajo, el precio
        no es reembolsable y las parcialidades pendientes siguen siendo exigibles.</p>
      <p><strong>11.4. Terminación por parte de Notoriovs.</strong> Notoriovs puede terminar un Servicio si el Cliente
        incumple estos términos de forma reiterada, si su oferta o su material viola la ley o las políticas de Meta, o
        si trata con violencia o falta de respeto al equipo. En ese caso, Notoriovs avisa por escrito y entrega el
        reporte con los datos generados hasta ese momento.</p>

      <h2 id="propiedad">12. Propiedad</h2>
      <p><strong>12.1. Son del Cliente:</strong> su cuenta publicitaria de Meta, los anuncios publicados, los públicos,
        el píxel, el historial de campañas y los datos de contacto de sus prospectos. Todo esto se queda con el Cliente
        al terminar el Servicio. Notoriovs trabaja dentro de la cuenta del Cliente, y el Cliente es administrador desde
        el primer día.</p>
      <p><strong>12.2. Son de Notoriovs:</strong> el Formulario, la página de aterrizaje, el CRM, el Tablero, las
        plantillas y los métodos de trabajo. Se dan de baja al terminar el Servicio.</p>
      <p><strong>12.3.</strong> Al terminar, Notoriovs entrega al Cliente la lista de sus prospectos en un formato de
        uso común (CSV o Excel), dentro de los 5 días hábiles siguientes.</p>
      <p><strong>12.4.</strong> El Cliente puede seguir usando los anuncios creados con su propio material.</p>

      <h2 id="inteligencia-artificial">13. Contenido hecho con inteligencia artificial</h2>
      <p>Cuando un Servicio incluye anuncios hechos o editados con herramientas de inteligencia artificial, Notoriovs los
        presenta al Cliente para su aprobación antes de publicarlos y los etiqueta como lo pidan las políticas de
        Meta.</p>

      <h2 id="datos-personales">14. Datos personales y confidencialidad</h2>
      <p><strong>14.1.</strong> El Cliente es responsable de los datos personales de sus prospectos. Notoriovs los trata
        solo para prestar el Servicio, conforme a la legislación mexicana en materia de protección de datos
        personales.</p>
      <p><strong>14.2.</strong> El Cliente debe contar con un aviso de privacidad para el Formulario. Notoriovs puede
        proponer un texto base, pero su contenido es responsabilidad del Cliente.</p>
      <p><strong>14.3.</strong> Notoriovs no vende, comparte ni usa los datos de los prospectos del Cliente para otros
        fines.</p>
      <p><strong>14.4.</strong> Notoriovs puede usar resultados agregados y anónimos de las campañas (por ejemplo, el
        costo promedio por prospecto en una industria) para calcular garantías y mejorar su servicio, sin revelar el
        nombre del Cliente ni datos de sus prospectos.</p>
      <p><strong>14.5.</strong> Notoriovs solo usa el nombre, el logotipo, las cifras o el testimonio del Cliente con su
        autorización previa y por escrito.</p>
      <p><strong>14.6.</strong> Ambas partes guardan confidencialidad sobre la información comercial que se
        compartan.</p>
      <p>Para conocer cómo tratamos tus datos, consulta nuestro{' '}
        <Link href={PRIVACY_URL} className="underline">Aviso de Privacidad</Link>.</p>

      <h2 id="responsabilidad">15. Limitación de responsabilidad</h2>
      <p><strong>15.1.</strong> Notoriovs no es responsable por decisiones, cambios de políticas, fallas, bloqueos o
        restricciones de Meta, ni por fallas de servicios de terceros como el proveedor del CRM o la plataforma de
        pago.</p>
      <p><strong>15.2.</strong> Notoriovs no es responsable por las ventas que el Cliente concrete o deje de concretar,
        ni por la forma en que atiende a sus prospectos.</p>
      <p><strong>15.3.</strong> La responsabilidad total de Notoriovs por cualquier causa relacionada con un Servicio no
        excederá el monto que el Cliente haya pagado por ese Servicio.</p>
      <p><strong>15.4.</strong> Ninguna de las partes es responsable por incumplimientos causados por caso fortuito o
        fuerza mayor.</p>

      <h2 id="contacto">16. Contacto y avisos</h2>
      <p><strong>16.1.</strong> Los avisos formales (cancelación, decisión del día 90, cambios de alcance) se envían por
        correo a <a href="mailto:info@notoriovs.com" className="font-bold">info@notoriovs.com</a> desde el correo que
        el Cliente registró al contratar.</p>
      <p><strong>16.2.</strong> La comunicación del día a día se hace por WhatsApp con el Account Manager asignado, de
        lunes a viernes, de 9:00 a 18:00 horas, hora del centro de México.</p>

      <h2 id="cambios">17. Cambios a estos términos</h2>
      <p>Notoriovs puede actualizar estos Términos y Condiciones. La fecha de la última actualización aparece al inicio
        de esta página. Los cambios no afectan a un periodo ya contratado. Para clientes con un Servicio mes a mes, los
        cambios se avisan por correo con al menos 30 días naturales de anticipación.</p>

      <h2 id="ley-aplicable">18. Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes
        se someten a los tribunales competentes de Guadalajara, Jalisco, y renuncian a cualquier otro fuero que pudiera
        corresponderles.</p>

      <div className="border-t border-dashed border-gray-400 mt-20 py-8">
        <div className="relative pt-16">
          <Image src="/images/NT-Logotype-H.png" alt="Notoriovs Studio" layout="fill" objectFit="contain"/>
        </div>
      </div>
    </div>
  );
}
