import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Send,
  Mail,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Coffee,
} from 'lucide-react';

const Contact = () => {
  const form = useRef();

  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('francig4444@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm(
        'service_w9i4hyj',
        'template_4lj788p',
        form.current,
        'gwEJQabAjmUlhwC8o'
      )
      .then(
        () => {
          setStatus('success');
          setFormData({
            user_name: '',
            user_email: '',
            message: '',
          });
          setTimeout(() => setStatus('idle'), 5000);
        },
        (error) => {
          console.error(error.text);
          setStatus('error');
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-midnight border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Columna izquierda: Info y mail directo */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-sky-400 text-sm">
              {'// 04. contact'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              Contacto
            </h2>
          </div>

          <p className="text-slate-400 text-base leading-relaxed">
            ¿Tenés una propuesta laboral, un proyecto en mente o querés debatir
            si tabs es mejor que espacios? Mandame un request y te respondo lo
            antes posible.
          </p>

        
          <div className="p-4 rounded-xl bg-navy border border-slate-800 space-y-3">
            <span className="font-mono text-xs text-slate-400 block">
              Mail de contacto
            </span>
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail size={16} className="text-sky-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm text-slate-200 truncate">
                  francig4444@gmail.com
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo electrónico"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/20 text-sky-400 font-mono text-xs transition shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-400 font-mono text-xs">
            <Coffee size={16} className="text-amber-400 shrink-0" />
            <span>Tiempo de respuesta promedio: menos de 1 termo de mate.</span>
          </div>
        </div>

        {/* Columna derecha: Formulario estilo cliente HTTP */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-navy border border-sky-400/20 shadow-2xl overflow-hidden">
            {/* Barra superior tipo Postman */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-400/30 font-semibold">
                  POST
                </span>
                <span className="text-slate-300">/api/v1/messages</span>
              </div>
              <span className="text-slate-500 hidden sm:inline">
                Content-Type: application/json
              </span>
            </div>

            <form ref={form} onSubmit={sendEmail} className="p-6 sm:p-8 space-y-5">
              {/* Campo Nombre */}
              <div className="space-y-2">
                <label
                  htmlFor="user_name"
                  className="block font-mono text-xs sm:text-sm text-slate-300"
                >
                  <span className="text-sky-400">"nombre"</span>:
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  required
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Ej: Leo Messi"
                  className="w-full px-4 py-3 rounded-lg bg-[#0d1424] border border-slate-800 text-slate-100 placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
                />
              </div>

              {/* Campo Email */}
              <div className="space-y-2">
                <label
                  htmlFor="user_email"
                  className="block font-mono text-xs sm:text-sm text-slate-300"
                >
                  <span className="text-sky-400">"email"</span>:
                </label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  required
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="tu.correo@ejemplo.com"
                  className="w-full px-4 py-3 rounded-lg bg-[#0d1424] border border-slate-800 text-slate-100 placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
                />
              </div>

              {/* Campo Mensaje */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block font-mono text-xs sm:text-sm text-slate-300"
                >
                  <span className="text-sky-400">"mensaje"</span>:
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escribí tu payload acá..."
                  className="w-full px-4 py-3 rounded-lg bg-[#0d1424] border border-slate-800 text-slate-100 placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition resize-y"
                />
              </div>

              {/* Botón de envío */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-mono font-semibold text-sm transition-all duration-200 shadow-lg shadow-sky-500/20"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Enviando request...</span>
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      <span>Enviar Request</span>
                    </>
                  )}
                </button>
              </div>

              {/* Respuestas HTTP de feedback */}
              {status === 'success' && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs sm:text-sm">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>
                    201 Created — ¡Mensaje recibido! Te respondo pronto.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono text-xs sm:text-sm">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>
                    500 Error — Algo falló al enviar. Escribime directo a
                    francig4444@gmail.com.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;