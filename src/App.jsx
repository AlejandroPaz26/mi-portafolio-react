function App() {
  return (
    <div className="min-h-screen bg-[#E2E8F0] p-4 sm:p-8 flex justify-center items-center font-sans">
      {/* Contenedor principal del Grid */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[160px]">
        
        {/* Tarjeta Principal (Ocupa 2 columnas y 2 filas) */}
        <div className="md:col-span-2 lg:col-span-2 row-span-2 bg-white rounded-[2rem] p-8 shadow-sm flex flex-col justify-center hover:shadow-md transition-shadow">
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full w-max mb-4">
            Estudiante de Ingeniería de Software
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Hola, soy Jose 👋
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Desarrollador enfocado en crear soluciones creativas, tanto en web como en aplicaciones móviles. Siempre explorando nuevas tecnologías y mejorando mi lógica de programación.
          </p>
        </div>

        {/* Tarjeta de Tecnologías (Ocupa 1 columna y 2 filas, estilo vertical) */}
        <div className="col-span-1 row-span-2 bg-[#1E293B] rounded-[2rem] p-6 shadow-sm flex flex-col items-center justify-center text-center text-white">
          <h3 className="font-semibold text-xl mb-4 text-gray-200">Stack de Desarrollo</h3>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">React & Vite</span>
            <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">Python</span>
            <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">PHP</span>
            <span className="bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium">Tailwind CSS</span>
          </div>
        </div>

        {/* Tarjeta Pequeña 1: Proyecto actual */}
        <div className="col-span-1 row-span-1 bg-[#D1FAE5] rounded-[2rem] p-6 shadow-sm flex flex-col justify-center hover:scale-[1.02] transition-transform cursor-pointer">
          <h4 className="font-bold text-emerald-800 mb-1">Proyecto en curso 🤖</h4>
          <p className="text-emerald-700 text-sm leading-snug">Implementando chatbots y automatizaciones con n8n.</p>
        </div>

        {/* Tarjeta Pequeña 2: Intereses/Hobbies */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1 row-span-1 bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
          <p className="text-gray-700 font-medium text-center text-sm">
            🎮 En mi tiempo libre me encuentras jugando Destiny 2 o Valorant.
          </p>
        </div>

        {/* Tarjeta Ancha: Educación / Idiomas (Ocupa 2 columnas en PC) */}
        <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-white rounded-[2rem] p-6 shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Formación Continua</h3>
            <p className="text-gray-500 text-sm mt-1">Actualmente mejorando mi nivel de inglés en el Británico.</p>
          </div>
          <div className="text-4xl bg-blue-50 p-3 rounded-2xl">📚</div>
        </div>

        {/* Tarjeta Pequeña 3: Metas personales */}
        <div className="col-span-1 row-span-1 bg-[#FEF3C7] rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
          <h4 className="font-bold text-amber-800 mb-1">🎯 Meta actual</h4>
          <p className="text-amber-700 text-sm">Aprender a tocar el ukelele.</p>
        </div>

      </div>
    </div>
  )
}

export default App