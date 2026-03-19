import React, { useState } from 'react';
import AudioPlayer from './AudioPlayer';
import { 
  Skull, MapPin, Phone, Instagram, Facebook, 
  Calendar as CalendarIcon, Clock, User, MessageSquare, 
  ChevronRight, Lock, LogOut, CheckCircle, Trash2, X
} from 'lucide-react';

// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'book', 'admin'
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [appointments, setAppointments] = useState([
    { id: 1, name: 'Carlos', surname: 'Ramirez', phone: '7221234567', date: '2026-03-20', time: '14:00', serviceType: 'Tatuaje', description: 'Pantera tradicional en el antebrazo, aprox 10x10cm.', status: 'pendiente' }
  ]);

  const navigateTo = (view) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300 font-sans selection:bg-red-900 selection:text-white flex flex-col">
      <Navbar currentView={currentView} navigateTo={navigateTo} isAdminAuthenticated={isAdminAuthenticated} />
      
      <main className="flex-grow flex flex-col">
        {currentView === 'home' && <HomeView navigateTo={navigateTo} />}
        {currentView === 'book' && <BookingView navigateTo={navigateTo} appointments={appointments} setAppointments={setAppointments} />}
        {currentView === 'admin' && (
          isAdminAuthenticated ? 
            <AdminDashboard appointments={appointments} setAppointments={setAppointments} setIsAdmin={setIsAdminAuthenticated} /> : 
            <AdminLogin setIsAdmin={setIsAdminAuthenticated} />
        )}
      </main>

      <Footer navigateTo={navigateTo} />
      <AudioPlayer />
    </div>
  );
}

// --- COMPONENTS ---

function Navbar({ currentView, navigateTo, isAdminAuthenticated }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Inicio' },
    { id: 'book', label: 'Agendar Cita' },
    { id: 'admin', label: isAdminAuthenticated ? 'Panel de Control' : 'Acceso Admin' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigateTo('home')}
          >
            <img src="https://i.imgur.com/TUZ6WOy.png" alt="Black Skull Logo" className="w-10 h-10 object-contain group-hover:scale-105 transition-transform" />
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-wider text-white uppercase leading-none">Black Skull</span>
              <span className="text-[10px] tracking-[0.2em] text-neutral-500 uppercase font-bold mt-1">Tattoo Studio</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                  currentView === link.id ? 'text-red-500' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            {currentView !== 'book' && (
              <button 
                onClick={() => navigateTo('book')}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-sm font-bold uppercase tracking-wider text-sm transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]"
              >
                Reserva Ahora
              </button>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-neutral-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <div className="space-y-1.5"><div className="w-6 h-0.5 bg-current"></div><div className="w-6 h-0.5 bg-current"></div><div className="w-6 h-0.5 bg-current"></div></div>}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-neutral-900 border-b border-neutral-800 absolute w-full left-0 top-20 shadow-2xl">
          <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => { navigateTo(link.id); setIsMobileMenuOpen(false); }}
                className={`text-left text-sm font-bold uppercase tracking-wider p-3 rounded-md ${
                  currentView === link.id ? 'bg-neutral-800 text-red-500' : 'text-neutral-400'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function HomeView({ navigateTo }) {
  return (
    <div className="flex flex-col w-full animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80" 
            alt="Fondo del Estudio de Tatuajes" 
            className="w-full h-full object-cover object-center opacity-40 grayscale"
          />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
          <span className="text-red-500 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 block">Est. 2006 • 20 Años de Excelencia</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-6 leading-[0.9]">
            Arte Audaz.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
              Legado Eterno.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 font-light">
            Tatuajes personalizados galardonados y perforaciones profesionales en el corazón de Toluca. Especialistas en tradicional, realismo, diseños ilustrativos y body piercing.
          </p>
          <button 
            onClick={() => navigateTo('book')}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-widest bg-red-600 overflow-hidden rounded-sm transition-all hover:scale-105"
          >
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
            <span className="relative flex items-center gap-2">
              Inicia tu Proyecto <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-6 bg-neutral-900/50 rounded-2xl border border-neutral-800 hover:border-red-900/50 transition-colors">
              <div className="w-16 h-16 bg-red-950/30 rounded-full flex items-center justify-center mb-6 text-red-500">
                <img src="https://i.imgur.com/TUZ6WOy.png" alt="Black Skull Icon" className="w-10 h-10 object-contain drop-shadow-md" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-3">Artistas Expertos</h3>
              <p className="text-neutral-400">Más de dos décadas de experiencia entregando piezas impecables, personalizadas a tu visión.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-neutral-900/50 rounded-2xl border border-neutral-800 hover:border-red-900/50 transition-colors">
              <div className="w-16 h-16 bg-red-950/30 rounded-full flex items-center justify-center mb-6 text-red-500">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-3">Ubicación Premium</h3>
              <p className="text-neutral-400">Planta Alta, 5 de Mayo<br/>Avenida J. Ma. Morelos Y P. 4 Ote 201<br/>Toluca, México</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-neutral-900/50 rounded-2xl border border-neutral-800 hover:border-red-900/50 transition-colors">
              <div className="w-16 h-16 bg-red-950/30 rounded-full flex items-center justify-center mb-6 text-red-500">
                <CalendarIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-3">Reserva Fácil</h3>
              <p className="text-neutral-400">Proceso de reserva en línea sin complicaciones con integración directa a WhatsApp para confirmaciones rápidas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Artistas Section */}
      <section className="py-24 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="w-full md:w-1/2">
              <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl group">
                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <img 
                  src="https://i.imgur.com/XUH90eQ.jpg" 
                  alt="Artistas de Black Skull" 
                  className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">Conoce a los Expertos</h2>
              <div className="w-16 h-1 bg-red-600 mx-auto md:mx-0"></div>
              <p className="text-lg text-neutral-400 font-light leading-relaxed">
                Con más de 20 años de trayectoria, nuestro equipo domina múltiples estilos de tatuaje, desde el tradicional y el realismo, así como técnicas avanzadas de perforación (piercing) con joyería de la más alta calidad.
              </p>
              <p className="text-lg text-neutral-400 font-light leading-relaxed">
                No solo hacemos tatuajes y piercings; creamos piezas de arte invaluables y modificaciones corporales seguras. Cada sesión es una colaboración directa contigo para asegurar que tu visión cobre vida con precisión clínica, estricta higiene y un impacto visual que dure toda la vida.
              </p>
            </div>
          </div>

          {/* Fundador */}
          <div className="mt-20 pt-16 border-t border-neutral-900">
            <h3 className="text-2xl font-black text-white uppercase tracking-wider text-center mb-10">Nuestro Fundador</h3>
            <div className="flex flex-col md:flex-row items-center gap-10 bg-neutral-900/40 border border-amber-900/30 rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(180,120,0,0.07)] hover:shadow-[0_0_60px_rgba(180,120,0,0.13)] transition-shadow">
              {/* Photo */}
              <div className="shrink-0 w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-amber-700/50 shadow-[0_0_30px_rgba(180,120,0,0.25)] group">
                <img
                  src="https://i.imgur.com/DrIuRLy.png"
                  alt="RULO – Fundador de Black Skull"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Info */}
              <div className="text-center md:text-left space-y-4">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.25em] bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Fundador. Artista. Leyenda
                </span>
                <h4 className="text-4xl font-black text-white uppercase tracking-tighter">RULO</h4>
                <div className="w-12 h-1 bg-amber-600 mx-auto md:mx-0"></div>
                <p className="text-neutral-400 font-light leading-relaxed max-w-lg">
                  Rulo fundó Black Skull con una visión clara: tatuar con alma, vivir con arte. Tenía un carácter firme y un corazón grande. Sabía quién era y lo que defendía. Su forma de estar presente, de compartir sin alardes, dejó huella en todos. Hoy, su pasión y su estilo siguen marcando cada línea que trazamos.
                </p>
              </div>
            </div>
          </div>

          {/* Tarjetas de Contacto de Artistas */}
          <div className="mt-16 pt-16 border-t border-neutral-900">
            <h3 className="text-2xl font-black text-white uppercase tracking-wider text-center mb-10">Contacto Directo</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Andrea Siles", fb: "Andrea Siles", ig: "Andrea_piercing_", wa: "7295316760", waDisplay: "729 531 6760" },
                { name: "Clematis Niobe", fb: "Clematis Niobe", ig: "roy_xtar", wa: "7221892621", waDisplay: "722 189 26 21" },
                { name: "Jeralt Valencia", fb: "Jeralt Valencia", ig: "Jeralt Valencia", wa: "7293088610", waDisplay: "729 308 8610" }
              ].map((artist, idx) => (
                <div key={idx} className="bg-neutral-900/30 p-8 rounded-2xl border border-neutral-800 hover:border-red-900/50 transition-all hover:-translate-y-1 flex flex-col items-center text-center">
                  <h4 className="text-xl font-black text-white uppercase tracking-wider mb-6">{artist.name}</h4>
                  <div className="space-y-4 w-full">
                    <a href={`https://wa.me/52${artist.wa}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-neutral-400 hover:text-green-500 transition-colors">
                      <Phone className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold tracking-wider">{artist.waDisplay}</span>
                    </a>
                    <a href={`https://instagram.com/${artist.ig.replace('@', '')}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-neutral-400 hover:text-white transition-colors">
                      <Instagram className="w-5 h-5 text-red-500" />
                      <span className="text-sm">@{artist.ig.replace('@', '')}</span>
                    </a>
                    <a href={`https://facebook.com/search/top/?q=${encodeURIComponent(artist.fb)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-neutral-400 hover:text-white transition-colors">
                      <Facebook className="w-5 h-5 text-red-500" />
                      <span className="text-sm">{artist.fb}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galería Section */}
      <section className="py-24 bg-neutral-900/20 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">Nuestro Trabajo</h2>
            <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-neutral-400 max-w-2xl mx-auto">Una muestra de nuestra dedicación, precisión y pasión por el arte del tatuaje.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              "https://i.imgur.com/HinXEwZ.jpg",
              "https://i.imgur.com/SV9hSHM.jpg",
              "https://i.imgur.com/AZrvE9g.jpg",
              "https://i.imgur.com/iZ4F25L.jpg",
              "https://i.imgur.com/KLzORLw.jpg",
              "https://i.imgur.com/5StgnDY.jpg"
            ].map((src, index) => (
              <div key={index} className="aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl group relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                <img 
                  src={src} 
                  alt={`Trabajo de Tatuaje ${index + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BookingView({ navigateTo, appointments, setAppointments }) {
  const [formData, setFormData] = useState({
    name: '', surname: '', phone: '', date: '', time: '', serviceType: 'Tatuaje', description: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newAppointment = {
      ...formData,
      id: Date.now(),
      status: 'pendiente'
    };
    setAppointments([...appointments, newAppointment]);
    
    const phoneNum = "527226644965";
    const message = `💀 *NUEVA SOLICITUD DE CITA* 💀\n\n*Servicio:* ${formData.serviceType}\n*Nombre:* ${formData.name} ${formData.surname}\n*Teléfono:* ${formData.phone}\n*Fecha Solicitada:* ${formData.date}\n*Hora:* ${formData.time}\n\n*Detalles:* ${formData.description}\n\n_Enviado vía Black Skull Web App_`;
    const waLink = `https://wa.me/${phoneNum}?text=${encodeURIComponent(message)}`;
    
    setIsSubmitted(true);
    window.open(waLink, '_blank');
  };

  if (isSubmitted) {
    return (
      <div className="flex-grow flex items-center justify-center p-4 animate-fade-in">
        <div className="max-w-md w-full bg-neutral-900 p-8 rounded-2xl border border-neutral-800 text-center">
          <div className="w-20 h-20 bg-green-950/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-wider mb-4">¡Solicitud Enviada!</h2>
          <p className="text-neutral-400 mb-8">
            Tu solicitud de cita ha sido registrada. Se debería haber abierto un chat de WhatsApp para enviar tus detalles directamente a nuestro estudio para la confirmación final.
          </p>
          <button 
            onClick={() => { setIsSubmitted(false); navigateTo('home'); }}
            className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-4 rounded-lg transition-colors uppercase tracking-wider"
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full px-4 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">Agenda una Sesión</h1>
        <p className="text-neutral-400">Completa el formulario a continuación. Nos conectaremos por WhatsApp para confirmar tu espacio y discutir el diseño.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-neutral-900/50 p-6 md:p-8 rounded-2xl border border-neutral-800 shadow-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4" /> Nombre
            </label>
            <input 
              required type="text" name="name" value={formData.name} onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              placeholder="Juan"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4" /> Apellido
            </label>
            <input 
              required type="text" name="surname" value={formData.surname} onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              placeholder="Pérez"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
            <Phone className="w-4 h-4" /> Número de Teléfono (WhatsApp)
          </label>
          <input 
            required type="tel" name="phone" value={formData.phone} onChange={handleChange}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
            placeholder="+52 722 664 4965"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
            <Skull className="w-4 h-4" /> Tipo de Servicio
          </label>
          <select 
            required name="serviceType" value={formData.serviceType} onChange={handleChange}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors appearance-none"
          >
            <option value="Tatuaje">Tatuaje</option>
            <option value="Piercing">Piercing (Perforación)</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" /> Fecha Preferida
            </label>
            <input 
              required type="date" name="date" value={formData.date} onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4" /> Hora Preferida
            </label>
            <input 
              required type="time" name="time" value={formData.time} onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> Descripción de la Idea
          </label>
          <textarea 
            required name="description" value={formData.description} onChange={handleChange} rows="4"
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors resize-none"
            placeholder={formData.serviceType === 'Tatuaje' ? "Describe tu idea, ubicación, tamaño y estilo (ej. Tradicional, Realismo, Líneas)..." : "Describe qué perforación deseas (ej. Nostril, Septum, Helix, Ombligo) y si tienes alguna preferencia de joyería..."}
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-all uppercase tracking-widest flex items-center justify-center gap-2 mt-4 shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
        >
          Enviar Solicitud y Abrir WhatsApp
        </button>
      </form>
    </div>
  );
}

function AdminLogin({ setIsAdmin }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '2006') { 
      setIsAdmin(true);
    } else {
      setError('PIN Inválido. Pista: Año de fundación.');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-md w-full bg-neutral-900 p-8 rounded-2xl border border-neutral-800 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-neutral-950 rounded-full flex items-center justify-center border border-neutral-800">
            <Lock className="w-8 h-8 text-neutral-400" />
          </div>
        </div>
        <h2 className="text-2xl font-black text-center text-white uppercase tracking-wider mb-8">Acceso Administrativo</h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-4 text-center text-2xl tracking-[0.5em] text-white focus:outline-none focus:border-red-500 transition-colors"
              placeholder="••••"
              maxLength="4"
            />
            {error && <p className="text-red-500 text-sm text-center mt-2 font-bold">{error}</p>}
          </div>
          <button 
            type="submit"
            className="w-full bg-white text-black hover:bg-neutral-200 font-bold py-3 px-4 rounded-lg transition-colors uppercase tracking-wider"
          >
            Desbloquear Panel
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ appointments, setAppointments, setIsAdmin }) {
  const updateStatus = (id, newStatus) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  const deleteAppointment = (id) => {
    if(confirm("¿Estás seguro de que deseas eliminar este registro?")) {
      setAppointments(appointments.filter(app => app.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-wider">Panel de Control</h1>
          <p className="text-neutral-400">Gestiona tus solicitudes de citas entrantes.</p>
        </div>
        <button 
          onClick={() => setIsAdmin(false)}
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-400 hover:text-red-500 transition-colors bg-neutral-900 px-4 py-2 rounded-lg border border-neutral-800"
        >
          <LogOut className="w-4 h-4" /> Cerrar Sesión
        </button>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-950 border-b border-neutral-800">
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider">Cliente</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider">Servicio</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider">Contacto</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider">Espacio Solicitado</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider min-w-[250px]">Detalles</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider text-center">Estado</th>
                <th className="p-4 text-sm font-bold text-neutral-400 uppercase tracking-wider text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-neutral-500 italic">Aún no hay citas reservadas.</td>
                </tr>
              ) : (
                appointments.map(app => (
                  <tr key={app.id} className="hover:bg-neutral-800/50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white">{app.name} {app.surname}</div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                        app.serviceType?.includes('Piercing') ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                      }`}>
                        {app.serviceType || 'Tatuaje'}
                      </span>
                    </td>
                    <td className="p-4 text-neutral-300">
                      <a href={`https://wa.me/52${app.phone.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="hover:text-green-500 flex items-center gap-1 transition-colors">
                        {app.phone}
                      </a>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-neutral-300">
                        <CalendarIcon className="w-4 h-4 text-neutral-500" /> {app.date}
                      </div>
                      <div className="flex items-center gap-2 text-neutral-400 text-sm mt-1">
                        <Clock className="w-4 h-4 text-neutral-500" /> {app.time}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-neutral-400 max-w-xs truncate" title={app.description}>
                      {app.description}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        app.status === 'pendiente' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                        app.status === 'confirmada' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        {app.status === 'pendiente' && (
                          <button 
                            onClick={() => updateStatus(app.id, 'confirmada')}
                            className="p-2 text-green-500 hover:bg-green-500/10 rounded-lg transition-colors" title="Confirmar"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                        )}
                        <button 
                          onClick={() => deleteAppointment(app.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors" title="Eliminar"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Footer({ navigateTo }) {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div 
              className="flex items-center gap-2 mb-4 cursor-pointer group"
              onClick={() => navigateTo('home')}
            >
              <img src="https://i.imgur.com/TUZ6WOy.png" alt="Black Skull Logo" className="w-8 h-8 object-contain group-hover:scale-105 transition-transform" />
              <span className="font-black text-lg tracking-wider text-white uppercase">Black Skull</span>
            </div>
            <p className="text-sm text-neutral-500 mb-6">
              20 años de experiencia en el arte y diseño de tatuajes. Elevando el arte en la piel a obras maestras para toda la vida.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-red-500 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-red-500 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Estudio</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigateTo('home')} className="text-neutral-500 hover:text-red-500 text-sm transition-colors">Inicio</button></li>
              <li><button onClick={() => navigateTo('book')} className="text-neutral-500 hover:text-red-500 text-sm transition-colors">Agendar Cita</button></li>
              <li><button onClick={() => navigateTo('admin')} className="text-neutral-500 hover:text-red-500 text-sm transition-colors">Portal de Admin</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-2">
             <h4 className="text-white font-bold uppercase tracking-wider mb-4">Contáctanos</h4>
             <ul className="space-y-4">
               <li className="flex items-start gap-3">
                 <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                 <span className="text-neutral-400 text-sm">
                   Avenida J. Ma. Morelos Y P. 4 Ote 201,<br/>
                   Planta Alta, 5 de Mayo, 50090<br/>
                   Toluca de Lerdo, Méx., Toluca, México
                 </span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone className="w-5 h-5 text-red-500 shrink-0" />
                 <span className="text-neutral-400 text-sm">722 664 4965</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-600 text-xs">
            © {new Date().getFullYear()} Black Skull Tattoo Studio. Todos los derechos reservados.
          </p>
          <p className="text-neutral-600 text-xs">
            Construido para escalabilidad y rendimiento.
          </p>
        </div>
      </div>
    </footer>
  );
}
