import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Menu, X, Code, Cpu, Zap, CheckCircle, MessageSquare } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      const data = await response.json();
      const aiMessage = { role: 'assistant', content: data.response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      setTimeout(() => {
        const aiMessage = { 
          role: 'assistant', 
          content: 'Gracias por tu mensaje. En este momento estoy en modo demo. Para activar la IA, necesitas conectar el backend con Ollama y Gemma3.' 
        };
        setMessages(prev => [...prev, aiMessage]);
        setLoading(false);
      }, 1000);
      return;
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-blue-500/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg">
                <Cpu className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Mundo Animal</h1>
                <p className="text-sm text-cyan-400">Software & Robótica</p>
              </div>
            </div>
            
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <nav className="hidden md:flex gap-6">
              {['inicio', 'servicios', 'acerca', 'contacto'].map(section => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-4 py-2 rounded-lg transition-all font-medium ${
                    activeSection === section
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-slate-800'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          {menuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-2 pb-4">
              {['inicio', 'servicios', 'acerca', 'contacto'].map(section => (
                <button
                  key={section}
                  onClick={() => {
                    setActiveSection(section);
                    setMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg transition-all text-left ${
                    activeSection === section
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-300 hover:bg-slate-800'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {activeSection === 'inicio' && (
          <div className="space-y-16">
            <section className="text-center space-y-6 py-12">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Innovación en <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Tecnología</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Desarrollamos soluciones de software avanzado y robótica para impulsar tu negocio hacia el futuro
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button 
                  onClick={() => setActiveSection('servicios')}
                  className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/50"
                >
                  Ver Servicios
                </button>
                <button 
                  onClick={() => setActiveSection('contacto')}
                  className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-all border border-slate-700"
                >
                  Contactar
                </button>
              </div>
            </section>

            <section className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/50 transition-all">
                <Code className="text-blue-400 mb-4" size={40} />
                <h3 className="text-2xl font-bold text-white mb-3">Desarrollo de Software</h3>
                <p className="text-gray-300">
                  Aplicaciones web y móviles personalizadas con las últimas tecnologías
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                <Cpu className="text-cyan-400 mb-4" size={40} />
                <h3 className="text-2xl font-bold text-white mb-3">Robótica Industrial</h3>
                <p className="text-gray-300">
                  Automatización y sistemas robóticos para optimizar procesos
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all">
                <Zap className="text-purple-400 mb-4" size={40} />
                <h3 className="text-2xl font-bold text-white mb-3">IA y Machine Learning</h3>
                <p className="text-gray-300">
                  Soluciones inteligentes que aprenden y se adaptan a tu negocio
                </p>
              </div>
            </section>
          </div>
        )}

        {activeSection === 'servicios' && (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8">Nuestros Servicios</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Desarrollo Web Personalizado', desc: 'Aplicaciones web escalables con React, Node.js y tecnologías modernas' },
                { title: 'Soluciones de Robótica', desc: 'Diseño e implementación de sistemas robóticos industriales' },
                { title: 'Consultoría Tecnológica', desc: 'Asesoramiento experto para la transformación digital' },
                { title: 'Inteligencia Artificial', desc: 'Implementación de modelos de IA y machine learning' },
                { title: 'Automatización de Procesos', desc: 'Optimización y automatización de flujos de trabajo' },
                { title: 'Mantenimiento y Soporte', desc: 'Soporte técnico continuo para tus sistemas' }
              ].map((service, idx) => (
                <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/50 transition-all">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-400 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                      <p className="text-gray-300">{service.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'acerca' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8">Acerca de Mundo Animal</h2>
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-blue-500/20 space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                Mundo Animal es una empresa líder en desarrollo de soluciones tecnológicas innovadoras. 
                Nos especializamos en software de vanguardia y robótica industrial, ayudando a empresas 
                de diversos sectores a transformar digitalmente sus procesos.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Con años de experiencia en el sector tecnológico, nuestro equipo combina conocimientos 
                técnicos avanzados con un enfoque centrado en el cliente, garantizando soluciones que 
                realmente marcan la diferencia.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Nos apasiona la innovación y creemos en el poder de la tecnología para crear un futuro mejor. 
                Cada proyecto es una oportunidad para superar expectativas y entregar valor real.
              </p>
            </div>
          </div>
        )}

        {activeSection === 'contacto' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8">Contacto</h2>
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-blue-500/20 space-y-6">
              <div className="space-y-4 text-gray-300">
                <p className="text-lg">
                  <span className="font-bold text-white">📧 Email:</span> info@mundoanimal.com
                </p>
                <p className="text-lg">
                  <span className="font-bold text-white">📱 Teléfono:</span> +591 123 456 789
                </p>
                <p className="text-lg">
                  <span className="font-bold text-white">🏢 Dirección:</span> Av. Tecnología 123, Cochabamba, Bolivia
                </p>
                <p className="text-lg">
                  <span className="font-bold text-white">🕐 Horario:</span> Lunes a Viernes, 9:00 - 18:00
                </p>
              </div>
              <div className="pt-6 border-t border-slate-700">
                <p className="text-gray-300">
                  ¿Tienes un proyecto en mente? ¡Contáctanos y hagámoslo realidad juntos!
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Chat Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50"
      >
        {chatOpen ? <X className="text-white" size={28} /> : <MessageSquare className="text-white" size={28} />}
      </button>

      {/* Chat Window */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-slate-800 rounded-xl shadow-2xl border border-blue-500/30 flex flex-col z-50">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-400 p-4 rounded-t-xl">
            <div className="flex items-center gap-2">
              <Bot className="text-white" size={24} />
              <div>
                <h3 className="text-white font-bold">Asistente IA</h3>
                <p className="text-blue-100 text-sm">Powered by Gemma3</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-8">
                <Bot size={48} className="mx-auto mb-4 text-blue-400" />
                <p>¡Hola! Soy tu asistente de IA.</p>
                <p className="text-sm">¿En qué puedo ayudarte hoy?</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={18} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[70%] p-3 rounded-lg ${
                  msg.role === 'user' 
                    ? 'bg-blue-500 text-white rounded-br-none' 
                    : 'bg-slate-700 text-gray-100 rounded-bl-none'
                }`}>
                  {msg.content}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-white" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="bg-slate-700 p-3 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t border-slate-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu mensaje..."
                className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 text-white p-2 rounded-lg transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;