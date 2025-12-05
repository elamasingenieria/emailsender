import React, { useState } from 'react';

import { Send, Link, Mail, Settings, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function App() {

  const [webhookUrl, setWebhookUrl] = useState('https://devwebhookn8n.ezequiellamas.com/webhook/1089f89e-d1c9-4ad3-9e45-b91bb3443046');

  const [showSettings, setShowSettings] = useState(false);

  const [formData, setFormData] = useState({

    email: '',

    docLink: ''

  });

  const [status, setStatus] = useState({ type: 'idle', message: '' }); // idle, loading, success, error

  // Validar si es un link de Google Docs básico

  const isGoogleDoc = (url) => {

    return url.includes('docs.google.com');

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    

    // Validaciones simples

    if (!webhookUrl) {

      setStatus({ type: 'error', message: 'Por favor configura la URL del Webhook primero.' });

      setShowSettings(true);

      return;

    }

    if (!isGoogleDoc(formData.docLink)) {

      setStatus({ type: 'error', message: 'El enlace no parece ser de Google Docs.' });

      return;

    }

    setStatus({ type: 'loading', message: 'Enviando datos...' });

    try {

      const payload = {

        email: formData.email,

        document_link: formData.docLink,

        sent_at: new Date().toISOString()

      };

      const response = await fetch(webhookUrl, {

        method: 'POST',

        headers: {

          'Content-Type': 'application/json',

        },

        body: JSON.stringify(payload),

      });

      if (response.ok) {

        setStatus({ type: 'success', message: '¡Datos enviados correctamente al Webhook!' });

        setFormData({ email: '', docLink: '' }); // Limpiar formulario

      } else {

        throw new Error(`Error del servidor: ${response.status}`);

      }

    } catch (error) {

      console.error(error);

      // Nota sobre CORS: Es común en pruebas locales con webhooks

      setStatus({ 

        type: 'error', 

        message: 'Error al enviar. Si usas un webhook gratuito, verifica los permisos CORS o revisa la URL.' 

      });

    }

  };

  return (

    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">

      

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">

        

        {/* Header */}

        <div className="bg-blue-600 p-6 text-white">

          <div className="flex justify-between items-center">

            <h1 className="text-2xl font-bold flex items-center gap-2">

              <Send className="w-6 h-6" />

              DocSender

            </h1>

            <button 

              onClick={() => setShowSettings(!showSettings)}

              className="p-2 hover:bg-blue-500 rounded-full transition-colors"

              title="Configuración del Webhook"

            >

              <Settings className="w-5 h-5" />

            </button>

          </div>

          <p className="text-blue-100 mt-2 text-sm">

            Envía documentos y contactos a tu automatización.

          </p>

        </div>

        {/* Configuración del Webhook (Colapsable) */}

        {showSettings && (

          <div className="bg-slate-100 p-4 border-b border-slate-200 animate-in slide-in-from-top-2 duration-300">

            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">

              URL de Destino (Webhook)

            </label>

            <input

              type="url"

              value={webhookUrl}

              onChange={(e) => setWebhookUrl(e.target.value)}

              placeholder="https://hook.us1.make.com/..."

              className="w-full p-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"

            />

            <p className="text-xs text-slate-500 mt-1">

              Ingresa aquí la URL que te provee Zapier, Make o n8n.

            </p>

          </div>

        )}

        {/* Formulario Principal */}

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          

          {/* Campo Email */}

          <div className="space-y-2">

            <label className="block text-sm font-medium text-slate-700">

              Correo Electrónico

            </label>

            <div className="relative group">

              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">

                <Mail className="w-5 h-5" />

              </div>

              <input

                type="email"

                required

                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"

                placeholder="cliente@empresa.com"

                value={formData.email}

                onChange={(e) => setFormData({ ...formData, email: e.target.value })}

              />

            </div>

          </div>

          {/* Campo Link Google Docs */}

          <div className="space-y-2">

            <label className="block text-sm font-medium text-slate-700">

              Enlace de Google Docs

            </label>

            <div className="relative group">

              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">

                <Link className="w-5 h-5" />

              </div>

              <input

                type="url"

                required

                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"

                placeholder="https://docs.google.com/document/..."

                value={formData.docLink}

                onChange={(e) => setFormData({ ...formData, docLink: e.target.value })}

              />

            </div>

          </div>

          {/* Botón de Submit */}

          <button

            type="submit"

            disabled={status.type === 'loading'}

            className={`w-full py-3 px-4 rounded-lg text-white font-semibold shadow-md transition-all transform active:scale-[0.98] flex items-center justify-center gap-2

              ${status.type === 'loading' 

                ? 'bg-blue-400 cursor-wait' 

                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'}`}

          >

            {status.type === 'loading' ? (

              <>

                <Loader2 className="w-5 h-5 animate-spin" />

                Procesando...

              </>

            ) : (

              <>

                Enviar a Webhook

                <Send className="w-4 h-4" />

              </>

            )}

          </button>

          {/* Mensajes de Estado */}

          {status.type !== 'idle' && (

            <div className={`p-4 rounded-lg flex items-start gap-3 text-sm animate-in fade-in zoom-in duration-300

              ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : ''}

              ${status.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' : ''}

            `}>

              {status.type === 'success' && <CheckCircle className="w-5 h-5 shrink-0" />}

              {status.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0" />}

              <span>{status.message}</span>

            </div>

          )}

          

        </form>

        

        <div className="bg-slate-50 p-3 text-center border-t border-slate-100">

          <p className="text-xs text-slate-400">

            Asegúrate que tu webhook acepte peticiones POST (JSON).

          </p>

        </div>

      </div>

    </div>

  );

}

