import type React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Briefcase, Shield, Heart, Target, Clock, MapPin, Phone, Mail, CheckCircle, TrendingUp, Handshake } from 'lucide-react';

interface PageProps {
    onBack: () => void;
}

const PageHeader = ({ onBack, children }: { onBack: () => void; children: React.ReactNode }) => (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-5xl">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-elite-primary transition-colors mb-8 group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Volver al inicio
            </button>
            {children}
        </div>
    </div>
);

// ─────────────────────────────────────────────
// ABOUT PAGE
// ─────────────────────────────────────────────

export const AboutPage: React.FC<PageProps> = ({ onBack }) => (
    <PageHeader onBack={onBack}>
        {/* Hero */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
        >
            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Nuestra Historia</div>
            <h1 className="font-serif text-4xl md:text-5xl text-elite-dark mb-6">Protección que evoluciona contigo</h1>
            <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
                Desde Coral Gables, Florida, Elite Insurance transforma la industria de seguros combinando experiencia humana con tecnología de vanguardia para ofrecer la protección que realmente necesitas.
            </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-2xl font-bold mb-6 text-elite-dark">¿Quiénes somos?</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Elite Insurance nació de una convicción simple: la protección financiera no debería ser complicada, costosa ni impersonal. Fundada por <strong>Yetsy Betancourt</strong>, nuestra agencia se ha convertido en un referente en el sur de Florida por ofrecer soluciones de seguros que se adaptan a la vida real de nuestros clientes.
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Trabajamos con las aseguradoras más reconocidas del mercado — GEICO, Progressive, Allstate, State Farm, Liberty Mutual y Nationwide — para garantizar que cada cliente reciba la cobertura óptima al mejor precio disponible.
                </p>
                <p className="text-slate-600 leading-relaxed">
                    Nuestra oficina en <strong>5545 SW 8th St, Suite 204, Coral Gables</strong> está abierta de lunes a viernes para atención personalizada, pero también ofrecemos servicio 100% digital para quienes prefieren la comodidad de gestionar sus pólizas desde cualquier lugar.
                </p>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-80 md:h-auto rounded-2xl overflow-hidden shadow-xl group"
            >
                <img src="/assets/images/210A1777.jpg" alt="Oficina Elite Insurance en Coral Gables" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-elite-dark/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs font-bold tracking-widest uppercase mb-1 text-elite-accent">Sede Central</p>
                    <p className="font-serif text-xl">Coral Gables, Florida</p>
                </div>
            </motion.div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Nuestros Pilares</div>
                <h2 className="font-serif text-3xl text-elite-dark">Lo que nos define</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Target, title: "Misión", desc: "Democratizar el acceso a seguros de calidad, ofreciendo asesoramiento experto, transparencia total en precios y un servicio al cliente que supere todas las expectativas." },
                    { icon: TrendingUp, title: "Visión", desc: "Ser la agencia de seguros número uno del sur de Florida, reconocida por la innovación tecnológica, la atención personalizada y la confianza de más de 50,000 familias protegidas." },
                    { icon: Heart, title: "Valores", desc: "Integridad en cada interacción, transparencia en cada cotización, compromiso con cada reclamo y pasión por proteger lo que más importa para nuestros clientes y sus familias." }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.15 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-elite-primary/10 flex items-center justify-center mb-6">
                            <item.icon className="text-elite-primary" size={28} />
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-elite-dark">{item.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Stats */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-elite-dark rounded-3xl p-10 md:p-16 mb-20"
        >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                    { value: "10K+", label: "Familias Protegidas" },
                    { value: "98%", label: "Reclamos Aprobados" },
                    { value: "15min", label: "Tiempo de Respuesta" },
                    { value: "6+", label: "Aseguradoras Aliadas" }
                ].map((stat, i) => (
                    <div key={i}>
                        <p className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{stat.label}</p>
                    </div>
                ))}
            </div>
        </motion.div>

        {/* Why Us */}
        <div className="mb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Ventajas</div>
                <h2 className="font-serif text-3xl text-elite-dark">¿Por qué Elite Insurance?</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                    { icon: Shield, title: "Agencia Licenciada", desc: "Operamos bajo todas las regulaciones del Departamento de Seguros de Florida (Florida Department of Financial Services)." },
                    { icon: Handshake, title: "Asesoramiento Imparcial", desc: "Al trabajar con múltiples aseguradoras, no representamos a una sola compañía — representamos tus intereses." },
                    { icon: Clock, title: "Reclamos Sin Burocracia", desc: "Gestionamos tus reclamos de principio a fin, negociando directamente con la aseguradora para que recibas lo que mereces." },
                    { icon: Globe, title: "Bilingüe: Español e Inglés", desc: "Atendemos a la comunidad hispana y angloparlante con la misma excelencia, sin barreras de idioma." }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex gap-5 p-6 bg-white rounded-xl border border-slate-100 shadow-sm"
                    >
                        <div className="w-12 h-12 rounded-xl bg-elite-primary/10 flex items-center justify-center shrink-0">
                            <item.icon className="text-elite-primary" size={22} />
                        </div>
                        <div>
                            <h3 className="font-bold text-base mb-1 text-elite-dark">{item.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Team Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
            >
                <img src="/assets/images/210A1783.jpg" alt="Equipo Elite Insurance" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
            >
                <img src="/assets/images/210A1879.jpg" alt="Reunión estratégica Elite Insurance" className="w-full h-full object-cover" />
            </motion.div>
        </div>

        {/* Contact CTA */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center bg-white p-10 md:p-16 rounded-3xl border border-slate-100 shadow-sm"
        >
            <h2 className="font-serif text-3xl text-elite-dark mb-4">¿Listo para hablar con un experto?</h2>
            <p className="text-slate-500 mb-8 max-w-xl mx-auto">Visítanos en nuestra oficina o contáctanos directamente. Estamos aquí para ayudarte a encontrar la protección perfecta.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/17868172907" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-3 bg-elite-dark text-white rounded-full hover:bg-slate-800 transition-all shadow-lg">
                    <Phone size={18} /> (786) 817-2907
                </a>
                <a href="mailto:info@eliteinsurance.com" className="flex items-center gap-2 px-8 py-3 border border-elite-dark text-elite-dark rounded-full hover:bg-elite-dark hover:text-white transition-all">
                    <Mail size={18} /> Enviar Email
                </a>
            </div>
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-slate-400">
                <MapPin size={14} />
                <span>5545 SW 8th St, Suite 204, Coral Gables, FL 33134</span>
            </div>
        </motion.div>
    </PageHeader>
);

// ─────────────────────────────────────────────
// LEGAL PAGES (Terms & Privacy)
// ─────────────────────────────────────────────

const TermsContent = () => (
    <>
        <p className="text-sm text-slate-400 mb-8">Última actualización: 1 de abril de 2026</p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">1. Aceptación de los Términos</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Al acceder, navegar o utilizar el sitio web de Elite Insurance ("eliteinsurance.merktop.com") y cualquiera de nuestros servicios relacionados, usted reconoce que ha leído, comprendido y acepta estar legalmente vinculado por estos Términos y Condiciones de Uso ("Términos"). Si no está de acuerdo con alguno de estos términos, le solicitamos que no utilice nuestros servicios.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">2. Descripción de los Servicios</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Elite Insurance opera como agencia de seguros licenciada en el estado de Florida. Nuestros servicios incluyen, pero no se limitan a:
        </p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li>Intermediación y asesoramiento en seguros de auto, hogar, vida, salud, comerciales y de responsabilidad civil.</li>
            <li>Cotización comparativa entre múltiples aseguradoras autorizadas.</li>
            <li>Asistencia en la gestión de reclamos y renovaciones de pólizas.</li>
            <li>Herramientas digitales de cotización y consulta en línea.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-4">
            Elite Insurance actúa como intermediario entre el cliente y las compañías aseguradoras. No somos la compañía aseguradora ni garantizamos la emisión de ninguna póliza. Las pólizas están sujetas a la aprobación y términos específicos de cada aseguradora.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">3. Elegibilidad</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Para utilizar nuestros servicios, usted debe tener al menos 18 años de edad y capacidad legal para celebrar contratos vinculantes bajo las leyes del estado de Florida. Al utilizar nuestros servicios, usted declara y garantiza que cumple con estos requisitos.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">4. Veracidad de la Información</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Usted se compromete a proporcionar información completa, veraz y actualizada en todos los formularios, cotizaciones y solicitudes. La información inexacta, incompleta o fraudulenta puede resultar en la denegación de cobertura, cancelación de pólizas o rechazo de reclamos por parte de la compañía aseguradora. Elite Insurance no se responsabiliza por consecuencias derivadas de información incorrecta proporcionada por el cliente.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">5. Cotizaciones y Precios</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Las cotizaciones proporcionadas a través de nuestro sitio web o por nuestros agentes son estimaciones basadas en la información proporcionada y están sujetas a cambios. Los precios finales son determinados exclusivamente por la compañía aseguradora tras la evaluación de riesgo correspondiente. Una cotización no constituye una oferta vinculante ni garantiza la emisión de una póliza.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">6. Propiedad Intelectual</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Todo el contenido de este sitio web — incluyendo textos, gráficos, logotipos, imágenes, software y diseño — es propiedad de Elite Insurance o de sus licenciantes y está protegido por las leyes de propiedad intelectual de Estados Unidos. Queda prohibida la reproducción, distribución, modificación o uso comercial sin autorización expresa por escrito.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">7. Limitación de Responsabilidad</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Elite Insurance no será responsable por daños directos, indirectos, incidentales, consecuentes o punitivos que surjan del uso o la imposibilidad de uso de nuestros servicios. Nuestra responsabilidad total no excederá el monto de las comisiones recibidas en relación con la póliza en cuestión. Esta limitación se aplica en la máxima medida permitida por la ley del estado de Florida.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">8. Cancelaciones y Reembolsos</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Las políticas de cancelación y reembolso están sujetas a los términos específicos de cada compañía aseguradora y de cada póliza individual. Elite Insurance asistirá al cliente en el proceso de cancelación, pero no garantiza reembolsos ni tiempos específicos de procesamiento, ya que estos dependen exclusivamente de la aseguradora emisora.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">9. Comunicaciones Electrónicas</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Al proporcionar su dirección de correo electrónico o número de teléfono, usted consiente recibir comunicaciones electrónicas relacionadas con su póliza, incluyendo recordatorios de renovación, actualizaciones de cobertura y notificaciones de servicio. Puede optar por no recibir comunicaciones promocionales en cualquier momento contactándonos directamente.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">10. Ley Aplicable y Jurisdicción</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Estos Términos se regirán e interpretarán de acuerdo con las leyes del estado de Florida, Estados Unidos, sin referencia a sus principios de conflictos de leyes. Cualquier disputa será sometida a la jurisdicción exclusiva de los tribunales del Condado de Miami-Dade, Florida.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">11. Modificaciones</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Elite Insurance se reserva el derecho de modificar estos Términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en este sitio web. El uso continuado de nuestros servicios después de la publicación de cambios constituye su aceptación de los Términos modificados.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">12. Contacto</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Para preguntas sobre estos Términos y Condiciones, contáctenos:
        </p>
        <div className="bg-slate-50 p-6 rounded-xl text-sm text-slate-600 space-y-1">
            <p className="font-bold text-elite-dark">Elite Insurance</p>
            <p>5545 SW 8th St, Suite 204</p>
            <p>Coral Gables, FL 33134</p>
            <p>Teléfono: (786) 817-2907</p>
            <p>Email: info@eliteinsurance.com</p>
        </div>
    </>
);

const PrivacyContent = () => (
    <>
        <p className="text-sm text-slate-400 mb-8">Última actualización: 1 de abril de 2026</p>

        <p className="text-slate-600 leading-relaxed mb-6">
            En Elite Insurance, su privacidad es una prioridad fundamental. Esta Política de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos su información personal cuando utiliza nuestro sitio web y servicios. Al usar nuestros servicios, usted acepta las prácticas descritas en esta política.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">1. Información que Recopilamos</h2>
        <p className="text-slate-600 leading-relaxed mb-3"><strong>Información proporcionada directamente por usted:</strong></p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li>Datos de identificación personal: nombre completo, fecha de nacimiento, número de licencia de conducir, número de Seguro Social (cuando sea requerido por la aseguradora).</li>
            <li>Información de contacto: dirección postal, correo electrónico, número de teléfono.</li>
            <li>Información financiera: historial crediticio (cuando sea relevante para la cotización), información de pago.</li>
            <li>Información relacionada con seguros: historial de reclamos, detalles de vehículos, información de propiedad, historial médico (para seguros de vida y salud).</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-3"><strong>Información recopilada automáticamente:</strong></p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li>Datos de navegación: dirección IP, tipo de navegador, páginas visitadas, tiempo de permanencia.</li>
            <li>Cookies y tecnologías similares para mejorar la funcionalidad del sitio y personalizar su experiencia.</li>
            <li>Información del dispositivo: sistema operativo, tipo de dispositivo, identificadores únicos.</li>
        </ul>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">2. Cómo Utilizamos su Información</h2>
        <p className="text-slate-600 leading-relaxed mb-3">Utilizamos su información personal para los siguientes propósitos:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li><strong>Prestación de servicios:</strong> procesar cotizaciones, gestionar solicitudes de pólizas, tramitar reclamos y brindar asistencia al cliente.</li>
            <li><strong>Comunicaciones:</strong> enviar notificaciones sobre su póliza, recordatorios de renovación, confirmaciones de transacciones y responder a sus consultas.</li>
            <li><strong>Mejora del servicio:</strong> analizar patrones de uso para optimizar nuestra plataforma, personalizar recomendaciones y desarrollar nuevos productos.</li>
            <li><strong>Cumplimiento legal:</strong> cumplir con obligaciones regulatorias, prevenir fraude y responder a requerimientos legales.</li>
        </ul>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">3. Compartición de Información</h2>
        <p className="text-slate-600 leading-relaxed mb-3">Podemos compartir su información personal con:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li><strong>Compañías aseguradoras:</strong> para la evaluación de riesgos, emisión de pólizas y procesamiento de reclamos.</li>
            <li><strong>Proveedores de servicios:</strong> empresas de tecnología, procesadores de pago y servicios de verificación que nos asisten en la operación del negocio, sujetos a acuerdos de confidencialidad.</li>
            <li><strong>Autoridades regulatorias:</strong> cuando sea requerido por ley, orden judicial o regulación del Departamento de Seguros de Florida.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-4">
            <strong>No vendemos, alquilamos ni comercializamos su información personal a terceros con fines de marketing.</strong>
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">4. Seguridad de los Datos</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Implementamos medidas de seguridad técnicas, administrativas y físicas diseñadas para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción. Estas medidas incluyen encriptación SSL/TLS para transmisiones de datos, control de acceso basado en roles, monitoreo de seguridad continuo y copias de seguridad cifradas. Sin embargo, ningún método de transmisión por Internet es 100% seguro, y no podemos garantizar la seguridad absoluta.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">5. Retención de Datos</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Conservamos su información personal durante el tiempo necesario para cumplir con los propósitos descritos en esta política, a menos que un período de retención más largo sea requerido o permitido por ley. La información relacionada con pólizas de seguros se conserva durante la vigencia de la póliza más un período adicional conforme a las regulaciones aplicables del estado de Florida (generalmente 5 años después de la cancelación o expiración de la póliza).
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">6. Sus Derechos</h2>
        <p className="text-slate-600 leading-relaxed mb-3">Usted tiene derecho a:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
            <li><strong>Acceso:</strong> solicitar una copia de la información personal que mantenemos sobre usted.</li>
            <li><strong>Corrección:</strong> solicitar la corrección de información personal inexacta o incompleta.</li>
            <li><strong>Eliminación:</strong> solicitar la eliminación de su información personal, sujeto a las obligaciones legales de retención.</li>
            <li><strong>Oposición:</strong> oponerse al procesamiento de su información para fines de marketing directo.</li>
            <li><strong>Portabilidad:</strong> solicitar la transferencia de su información a otro proveedor de servicios en un formato estructurado.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-4">
            Para ejercer cualquiera de estos derechos, contáctenos utilizando la información al final de esta política. Responderemos a su solicitud dentro de los 30 días calendario.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">7. Cookies</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Nuestro sitio utiliza cookies esenciales para el funcionamiento del sitio, cookies de rendimiento para analizar el uso del sitio (Google Analytics) y cookies de funcionalidad para recordar sus preferencias. Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad de ciertas partes del sitio.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">8. Menores de Edad</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos intencionalmente información personal de menores. Si descubrimos que hemos recopilado información de un menor, la eliminaremos de inmediato.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">9. Cambios en esta Política</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Nos reservamos el derecho de actualizar esta Política de Privacidad periódicamente. Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente. Le recomendamos revisar esta política regularmente.
        </p>

        <h2 className="text-xl font-bold text-elite-dark mt-8 mb-4">10. Contacto</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
            Si tiene preguntas sobre esta Política de Privacidad o desea ejercer sus derechos, contáctenos:
        </p>
        <div className="bg-slate-50 p-6 rounded-xl text-sm text-slate-600 space-y-1">
            <p className="font-bold text-elite-dark">Elite Insurance — Oficial de Privacidad</p>
            <p>5545 SW 8th St, Suite 204</p>
            <p>Coral Gables, FL 33134</p>
            <p>Teléfono: (786) 817-2907</p>
            <p>Email: privacy@eliteinsurance.com</p>
        </div>
    </>
);

export const LegalPage: React.FC<PageProps & { type: 'terms' | 'privacy' }> = ({ onBack, type }) => (
    <PageHeader onBack={onBack}>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-14 rounded-2xl shadow-sm border border-slate-200"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-elite-primary/10 flex items-center justify-center">
                    <Shield className="text-elite-primary" size={24} />
                </div>
                <div>
                    <h1 className="font-serif text-3xl md:text-4xl text-elite-dark">
                        {type === 'terms' ? 'Términos y Condiciones' : 'Política de Privacidad'}
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">Elite Insurance — Documento legal</p>
                </div>
            </div>
            <div className="max-w-none">
                {type === 'terms' ? <TermsContent /> : <PrivacyContent />}
            </div>
        </motion.div>
    </PageHeader>
);

// ─────────────────────────────────────────────
// CAREERS PAGE
// ─────────────────────────────────────────────

const jobs = [
    {
        title: "Agente de Seguros Licenciado",
        type: "Tiempo Completo",
        department: "Ventas",
        desc: "Buscamos agentes con licencia 2-20 o 2-15 del estado de Florida para unirse a nuestro equipo de asesores. Experiencia mínima de 2 años en ventas de seguros personales o comerciales.",
        requirements: ["Licencia activa 2-20 o 2-15 de Florida", "Bilingüe español/inglés", "Experiencia en CRM y herramientas digitales", "Excelentes habilidades de comunicación"]
    },
    {
        title: "Especialista en Reclamos",
        type: "Tiempo Completo",
        department: "Operaciones",
        desc: "Gestiona y da seguimiento a reclamos de nuestros clientes, coordinando con aseguradoras para asegurar resoluciones justas y oportunas.",
        requirements: ["Experiencia en gestión de reclamos", "Conocimiento de pólizas P&C", "Atención al detalle excepcional", "Capacidad de negociación"]
    },
    {
        title: "Ejecutivo de Cuentas Comerciales",
        type: "Tiempo Completo",
        department: "Comercial",
        desc: "Desarrolla y gestiona una cartera de clientes comerciales, ofreciendo soluciones de seguros para pequeñas y medianas empresas en el sur de Florida.",
        requirements: ["Licencia 2-20 de Florida", "3+ años en seguros comerciales", "Red de contactos empresariales", "Orientación a resultados"]
    },
    {
        title: "Coordinador de Servicio al Cliente",
        type: "Medio Tiempo",
        department: "Atención al Cliente",
        desc: "Primera línea de contacto para nuestros clientes. Gestiona consultas, programa citas, y asiste en procesos de renovación y cambios de póliza.",
        requirements: ["Bilingüe español/inglés", "Experiencia en atención al cliente", "Conocimiento básico de seguros (capacitación disponible)", "Habilidad con tecnología"]
    }
];

export const CareersPage: React.FC<PageProps> = ({ onBack }) => (
    <PageHeader onBack={onBack}>
        {/* Hero */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Carreras</div>
            <h1 className="font-serif text-4xl md:text-5xl text-elite-dark mb-4">Únete a la Élite</h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                Estamos construyendo el futuro de la protección financiera en el sur de Florida. Buscamos personas apasionadas que quieran hacer la diferencia.
            </p>
        </motion.div>

        {/* Culture */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-elite-dark rounded-3xl p-10 md:p-14 mb-16 text-white"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                    <h2 className="font-serif text-2xl mb-4">¿Por qué trabajar con nosotros?</h2>
                    <p className="text-slate-300 leading-relaxed mb-6">
                        En Elite Insurance no solo vendemos seguros — construimos relaciones de confianza con la comunidad. Ofrecemos un ambiente de trabajo dinámico donde la tecnología y el toque humano se complementan.
                    </p>
                </div>
                <div className="space-y-4">
                    {[
                        "Comisiones competitivas + bonos por rendimiento",
                        "Capacitación continua y desarrollo profesional",
                        "Herramientas tecnológicas de última generación",
                        "Ambiente bilingüe e inclusivo",
                        "Horario flexible (posiciones híbridas disponibles)",
                        "Plan de salud y beneficios adicionales"
                    ].map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <CheckCircle size={18} className="text-elite-accent shrink-0" />
                            <span className="text-sm text-slate-300">{benefit}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>

        {/* Job Listings */}
        <div className="mb-16">
            <div className="text-center mb-10">
                <h2 className="font-serif text-3xl text-elite-dark mb-2">Posiciones Abiertas</h2>
                <p className="text-slate-500">Todas las posiciones son en Coral Gables, FL</p>
            </div>
            <div className="space-y-6">
                {jobs.map((job, i) => (
                    <motion.div
                        key={job.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="bg-white p-8 rounded-xl border border-slate-200 hover:border-elite-primary/30 hover:shadow-lg transition-all group"
                    >
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-elite-primary/10 flex items-center justify-center shrink-0">
                                    <Briefcase className="text-elite-primary" size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl text-elite-dark">{job.title}</h3>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        <span className="text-xs font-bold uppercase bg-elite-primary/10 text-elite-primary px-3 py-1 rounded-full">{job.department}</span>
                                        <span className="text-xs font-bold uppercase bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{job.type}</span>
                                        <span className="text-xs font-bold uppercase bg-slate-100 text-slate-600 px-3 py-1 rounded-full flex items-center gap-1">
                                            <MapPin size={10} /> Coral Gables, FL
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-slate-600 mb-4 leading-relaxed">{job.desc}</p>
                        <div className="mb-4">
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Requisitos:</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {job.requirements.map((req, j) => (
                                    <div key={j} className="flex items-center gap-2 text-sm text-slate-500">
                                        <CheckCircle size={14} className="text-elite-accent shrink-0" />
                                        {req}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <a
                            href={`mailto:careers@eliteinsurance.com?subject=Aplicación: ${job.title}`}
                            className="inline-flex items-center gap-2 text-elite-primary font-bold text-sm hover:underline group-hover:gap-3 transition-all"
                        >
                            Aplicar ahora <ArrowLeft size={14} className="rotate-180" />
                        </a>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* General Application CTA */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-slate-100 p-10 rounded-2xl"
        >
            <h3 className="font-serif text-2xl text-elite-dark mb-3">¿No ves la posición ideal?</h3>
            <p className="text-slate-500 mb-6 max-w-lg mx-auto">
                Siempre estamos buscando talento excepcional. Envíanos tu currículum y te contactaremos cuando surja una oportunidad adecuada.
            </p>
            <a
                href="mailto:careers@eliteinsurance.com?subject=Aplicación General"
                className="inline-flex items-center gap-2 px-8 py-3 bg-elite-dark text-white rounded-full hover:bg-slate-800 transition-all shadow-lg"
            >
                <Mail size={18} /> Enviar Currículum
            </a>
        </motion.div>
    </PageHeader>
);

// ─────────────────────────────────────────────
// PRESS PAGE
// ─────────────────────────────────────────────

const pressReleases = [
    {
        date: 'Marzo 15, 2026',
        title: 'Elite Insurance expande operaciones con nueva oficina en Coral Gables',
        source: 'Miami Herald',
        summary: 'La agencia de seguros anuncia la apertura de su nueva sede en 5545 SW 8th St, consolidando su presencia en el corazón de la comunidad hispana del sur de Florida.',
        img: '/assets/images/210A1731.jpg'
    },
    {
        date: 'Febrero 20, 2026',
        title: 'Tecnología e innovación: cómo Elite Insurance digitaliza la experiencia de seguros',
        source: 'South Florida Business Journal',
        summary: 'Un análisis de cómo la agencia fundada por Yetsy Betancourt está utilizando herramientas digitales y chatbots de IA para simplificar el proceso de cotización y reclamos.',
        img: '/assets/images/210A1783.jpg'
    },
    {
        date: 'Enero 10, 2026',
        title: 'Elite Insurance reconocida entre las agencias de más rápido crecimiento en Florida',
        source: 'Insurance Journal',
        summary: 'Con más de 10,000 familias protegidas y un índice de satisfacción del 98%, la agencia se posiciona como referente en el mercado de seguros del sur de Florida.',
        img: '/assets/images/210A1879.jpg'
    },
    {
        date: 'Noviembre 5, 2025',
        title: 'Yetsy Betancourt: la emprendedora que está cambiando el juego de los seguros',
        source: 'El Nuevo Herald',
        summary: 'Perfil de la fundadora y CEO de Elite Insurance, quien dejó una carrera corporativa para crear una agencia centrada en la comunidad hispana de Miami.',
        img: '/assets/images/210A1740.jpg'
    }
];

export const PressPage: React.FC<PageProps> = ({ onBack }) => (
    <PageHeader onBack={onBack}>
        {/* Hero */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
        >
            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Medios</div>
            <h1 className="font-serif text-4xl md:text-5xl text-elite-dark mb-4">Sala de Prensa</h1>
            <p className="text-xl text-slate-500 max-w-3xl">
                Noticias, comunicados y cobertura mediática sobre Elite Insurance y nuestro impacto en la industria de seguros del sur de Florida.
            </p>
        </motion.div>

        {/* Press Releases */}
        <div className="space-y-8 mb-16">
            {pressReleases.map((news, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="flex flex-col md:flex-row gap-6 items-stretch p-6 md:p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-lg transition-all group"
                >
                    <div className="w-full md:w-56 h-40 md:h-auto rounded-xl overflow-hidden flex-shrink-0">
                        <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="text-xs font-bold text-elite-primary uppercase tracking-widest">{news.source}</span>
                            <span className="text-xs text-slate-300">|</span>
                            <span className="text-xs text-slate-400">{news.date}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-serif font-bold text-elite-dark mb-3 group-hover:text-elite-primary transition-colors">{news.title}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm">{news.summary}</p>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Media Contact */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="font-serif text-2xl text-elite-dark mb-3">Contacto de Prensa</h2>
                    <p className="text-slate-500 leading-relaxed mb-6">
                        Para solicitudes de entrevistas, información adicional o recursos de prensa, comuníquese con nuestro equipo de comunicaciones.
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <Mail size={16} className="text-elite-primary" />
                            <span>press@eliteinsurance.com</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <Phone size={16} className="text-elite-primary" />
                            <span>(786) 817-2907</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <MapPin size={16} className="text-elite-primary" />
                            <span>5545 SW 8th St, Suite 204, Coral Gables, FL 33134</span>
                        </div>
                    </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">Kit de Prensa</h3>
                    <div className="space-y-3">
                        {[
                            "Logo en alta resolución (PNG, SVG)",
                            "Fotos corporativas oficiales",
                            "Biografía de la fundadora",
                            "Hoja de datos de la empresa"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                                <CheckCircle size={14} className="text-elite-accent" />
                                {item}
                            </div>
                        ))}
                    </div>
                    <a
                        href="mailto:press@eliteinsurance.com?subject=Solicitud Kit de Prensa"
                        className="inline-block mt-4 text-elite-primary font-bold text-sm hover:underline"
                    >
                        Solicitar Kit de Prensa →
                    </a>
                </div>
            </div>
        </motion.div>
    </PageHeader>
);
