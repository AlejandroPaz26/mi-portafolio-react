import React, { useState, useEffect } from 'react';

function App() {
  const misProyectos = [
    { 
      id: 1, 
      titulo: 'Chatbot COOPOLO', 
      imagen: '/proyectos/Coopolo1.png', 
      link: '#', 
      textoBoton: 'Ver Web' 
    },
    { 
      id: 2, 
      titulo: 'App Móvil - Android & SQLite', 
      imagen: '/proyectos/repro.jpeg', 
      link: 'https://drive.google.com/file/d/1H7-Ky2k2HKXnU0D4enk2gvaZZWjRK1N-/view?usp=sharing', 
      textoBoton: 'Descargar APK' 
    },
    { 
      id: 3, 
      titulo: 'Gestor Financiero en Python', 
      imagen: '/proyectos/gestor_gastos.png', 
      link: 'https://visionary-valkyrie-b2b61f.netlify.app/', 
      textoBoton: 'Ver Repositorio' 
    },
    { 
      id: 4, 
      titulo: 'Aventura 2D con Phaser', 
      imagen: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800&h=400', 
      link: '#', 
      textoBoton: 'Jugar Demo' 
    }
  ];

  // Estado para controlar qué diapositiva del carrusel se está mostrando
  const [currentIndex, setCurrentIndex] = useState(0);

  // Temporizador para cambiar la diapositiva automáticamente cada 3.5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % misProyectos.length);
    }, 3500);
    
    // Limpiamos el temporizador si el componente se desmonta
    return () => clearInterval(timer);
  }, [misProyectos.length]);

  return (
    <div className="min-h-screen bg-[#E2E8F0] font-sans flex flex-col">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <span className="text-xl font-extrabold text-gray-900 tracking-tighter">
            Alejandro's<span className="text-blue-600">Dev</span>
          </span>
          <div className="flex gap-6">
            <a href="#inicio" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Inicio</a>
            <a href="#proyectos" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Proyectos</a>
            <a href="#contacto" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Contacto</a>
          </div>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main className="p-4 sm:p-8 flex flex-col items-center flex-grow" id="inicio">
        
        {/* BENTO GRID (Tu presentación) */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[160px] mb-16">
          
          <div className="md:col-span-2 lg:col-span-2 row-span-2 bg-white rounded-[2rem] p-8 shadow-sm flex flex-col justify-center hover:shadow-md transition-shadow">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full w-max mb-4">
              Ingeniería de Software
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Hola, somos el DreamTeam 👋
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Desarrolladores enfocado en crear soluciones creativas, tanto en web como en aplicaciones móviles. Siempre explorando nuevas tecnologías y satisfaciendo las necesidades de los usuarios.
            </p>
          </div>

          <div className="col-span-1 row-span-2 bg-[#1E293B] rounded-[2rem] p-6 shadow-sm flex flex-col items-center justify-center text-center text-white">
            <h3 className="font-semibold text-xl mb-4 text-gray-200">Stack Principal</h3>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">React</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">Python</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">PHP</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">Tailwind</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">C#</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">SQL</span>
              <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">DJango</span>
              
              
            </div>
          </div>

          <div className="col-span-1 row-span-1 bg-[#D1FAE5] rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
            <h4 className="font-bold text-emerald-800 mb-1">Proyecto en curso 🤖</h4>
            <p className="text-emerald-700 text-sm leading-snug">Implementando automatizaciones con n8n.</p>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-1 row-span-1 bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
            <p className="text-gray-700 font-medium text-center text-sm">
              🎮 En mi tiempo libre juego Destiny 2 o Valorant.
            </p>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-white rounded-[2rem] p-6 shadow-sm flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Formación Continua</h3>
              <p className="text-gray-500 text-sm mt-1">Actualmente somos estudiantes de ultimo año de Ing.Software con experiencia de multiples proyectos.</p>
            </div>
            <div className="text-4xl bg-blue-50 p-3 rounded-2xl">📚</div>
          </div>

          <div className="col-span-1 row-span-1 bg-[#FEF3C7] rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
            <h4 className="font-bold text-amber-800 mb-1">🎯 Meta actual</h4>
            <p className="text-amber-700 text-sm">Cumplir mas aya de las necesidades de cada usuario.</p>
          </div>

        </div>

        {/* CARRUSEL AUTOMÁTICO */}
        <div id="proyectos" className="max-w-3xl w-full scroll-mt-24 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">Mis Proyectos Destacados</h2>
            <p className="text-gray-500 mt-2">Soluciones en código, web y móvil</p>
          </div>
          
          {/* Contenedor principal del carrusel */}
          <div className="relative overflow-hidden rounded-[2rem] shadow-lg bg-white group">
            
            {/* Cinta que se mueve */}
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {misProyectos.map((proyecto) => (
                <div key={proyecto.id} className="w-full flex-shrink-0 p-6 flex flex-col md:flex-row items-center gap-6">
                  <img 
                    src={proyecto.imagen} 
                    alt={proyecto.titulo} 
                    className="w-full md:w-1/2 h-64 object-cover rounded-2xl shadow-sm"
                  />
                  <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{proyecto.titulo}</h3>
                    <p className="text-gray-600 mb-8">Una breve descripción de lo que hace este proyecto, las tecnologías aplicadas y el problema que resuelve.</p>
                    <a 
                      href={proyecto.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300 shadow-md hover:shadow-lg w-full md:w-auto text-center"
                    >
                      {proyecto.textoBoton}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Puntos indicadores abajo del carrusel */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {misProyectos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'bg-blue-600 w-6' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER CON REDES SOCIALES */}
      <footer id="contacto" className="bg-[#1E293B] text-white py-12 mt-auto">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-6">¿Hablamos?</h2>
          <p className="text-gray-400 mb-8 text-center max-w-md">
            Si te interesa mi perfil, quieres colaborar en un proyecto o simplemente saludar, ¡mis redes están abiertas!
          </p>
          
          <div className="flex gap-6 mb-8">
            {/* WhatsApp */}
            <a href="https://wa.me/TUNUMEROAQUI" target="_blank" rel="noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-green-500 hover:-translate-y-1 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            </a>
            
            {/* LinkedIn */}
            <a href="#" target="_blank" rel="noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>

            {/* Facebook */}
            <a href="#" target="_blank" rel="noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-blue-500 hover:-translate-y-1 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>

            {/* Instagram */}
            <a href="#" target="_blank" rel="noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-pink-600 hover:-translate-y-1 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>
          <p className="text-gray-500 text-sm">© 2026 Jose Alejandro Galvez Paz. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App