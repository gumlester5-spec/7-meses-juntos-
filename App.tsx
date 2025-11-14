
import React, { useState, useEffect, useCallback, useMemo } from 'react';

// --- Helper Components ---

const HeartIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.36 7.1L22 9.5l-5.64 5.4L18.72 22 12 18.2 5.28 22l2.36-7.1L2 9.5l7.64-.4L12 2z"/>
    </svg>
);

const FallingHearts: React.FC = () => {
    const hearts = useMemo(() => {
        return Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 5 + 8}s`, // 8 to 13 seconds
            animationDelay: `${Math.random() * 10}s`,
            opacity: Math.random() * 0.5 + 0.3, // 0.3 to 0.8
            size: `${Math.random() * 20 + 10}px` // 10px to 30px
        }));
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" aria-hidden="true">
            {hearts.map(heart => (
                <HeartIcon
                    key={heart.id}
                    className="absolute text-red-300"
                    style={{
                        left: heart.left,
                        width: heart.size,
                        height: heart.size,
                        opacity: heart.opacity,
                        animation: `fall ${heart.animationDuration} ${heart.animationDelay} linear infinite`,
                    }}
                />
            ))}
        </div>
    );
};

// --- Main Content Components ---

const Header: React.FC<{ startDate: string; anniversaryDate: string }> = ({ startDate, anniversaryDate }) => (
  <header className="relative text-center p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg w-full">
    <SparkleIcon className="absolute top-4 left-4 w-6 h-6 text-yellow-400 opacity-70 transform -rotate-12" />
    <h1 className="font-cursive text-4xl sm:text-5xl md:text-7xl text-purple-700">7 Meses Juntos</h1>
    <p className="text-slate-600 text-base sm:text-lg md:text-2xl mt-2">Mi amor</p>
    <div className="flex justify-center items-center space-x-4 mt-4 text-slate-500">
      <span className="font-semibold text-sm sm:text-base">{startDate}</span>
      <HeartIcon className="w-5 h-5 text-red-400" />
      <span className="font-semibold text-sm sm:text-base">{anniversaryDate}</span>
    </div>
    <SparkleIcon className="absolute bottom-4 right-4 w-6 h-6 text-yellow-400 opacity-70 transform rotate-12" />
  </header>
);

interface TimeTogether {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TimeTogetherCounter: React.FC<{ time: TimeTogether }> = ({ time }) => (
  <div className="my-8 p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg text-center w-full max-w-2xl">
    <p className="text-slate-700 text-lg sm:text-xl mb-4">Nuestro tiempo juntos:</p>
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      <div className="text-center bg-purple-100 p-2 sm:p-3 rounded-lg">
        <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600">{time.days}</p>
        <p className="text-xs sm:text-sm text-slate-500">Días</p>
      </div>
      <div className="text-center bg-purple-100 p-2 sm:p-3 rounded-lg">
        <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600">{String(time.hours).padStart(2, '0')}</p>
        <p className="text-xs sm:text-sm text-slate-500">Horas</p>
      </div>
      <div className="text-center bg-purple-100 p-2 sm:p-3 rounded-lg">
        <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600">{String(time.minutes).padStart(2, '0')}</p>
        <p className="text-xs sm:text-sm text-slate-500">Minutos</p>
      </div>
      <div className="text-center bg-purple-100 p-2 sm:p-3 rounded-lg">
        <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600">{String(time.seconds).padStart(2, '0')}</p>
        <p className="text-xs sm:text-sm text-slate-500">Segundos</p>
      </div>
    </div>
  </div>
);

const PoemSection: React.FC = () => (
  <section className="my-8 p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg w-full max-w-2xl text-center">
    <h2 className="font-cursive text-3xl sm:text-4xl text-purple-700 mb-6">Un Poema Para Ti</h2>
    <div className="text-slate-700 text-base sm:text-lg whitespace-pre-wrap">
      {`Siete meses, amor, y aquí seguimos,
como dos locos que encontraron su lugar.
Entre risas, celitos y “amosh”,
hicimos de cada día un pequeño hogar.

Yo te elijo hoy, mañana y siempre,
te elijo en tu ternura y en tu desordencito lindo.
Te quiero en tus palabras largas,
en tus dramas de dos minutos
y en tu forma de abrazarme sin tocarme.

Siete meses contigo saben a destino.
Y lo volvería a empezar todo…
solo para llegar otra vez a ti.`}
    </div>
  </section>
);

const PoemSection2: React.FC = () => (
  <section className="my-8 p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg w-full max-w-2xl text-center">
    <h2 className="font-cursive text-3xl sm:text-4xl text-purple-700 mb-6">Y Otro Poema Más...</h2>
    <div className="text-slate-700 text-base sm:text-lg whitespace-pre-wrap">
      {`Mi vida, qué suerte la mía,
que entre tanta gente te encontré a ti.
Eres luz, eres calma, eres bulla,
eres todo lo que jamás supe pedir.

Si el mundo se apaga, tú prendes mi alma.
Si yo me caigo, tu amor me levanta.
Y si la vida dudara de nosotros,
yo no lo haría.
Porque contigo entendí
que amar también es hogar.`}
    </div>
  </section>
);

const PoemSection3: React.FC = () => (
  <section className="my-8 p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg w-full max-w-2xl text-center">
    <h2 className="font-cursive text-3xl sm:text-4xl text-purple-700 mb-6">Y Un Poema Final...</h2>
    <div className="text-slate-700 text-base sm:text-lg whitespace-pre-wrap">
      {`Valeria, mi corazón tiene tu nombre pintado suave,
como si hubiera nacido para pronunciarlo.
En tus risas cabe el universo,
y en tus enojitos chiquitos, mi paciencia favorita.

Si este amor fuera un camino,
yo caminaría descalzo con tal de llegar a ti.
Si este amor fuera un sueño,
que nadie me despierte.
Porque siete meses contigo
son apenas el prólogo
de lo que quiero vivir.`}
    </div>
  </section>
);

const LoveNoteCard: React.FC<{ text: string; bgColor: string; rotation: string; }> = ({ text, bgColor, rotation }) => (
    <div className={`p-4 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:rotate-0 ${bgColor} ${rotation}`}>
        <p className="text-slate-700 italic text-center text-sm sm:text-md">{text}</p>
    </div>
);

const notes = [
    { text: "7 meses, mi amor… y cada día me haces sentir que elegí bien. Gracias por existir tan bonito.", bgColor: "bg-purple-100", rotation: "rotate-[-3deg]" },
    { text: "Contigo aprendí que el amor también se ríe, hace drama y después vuelve a abrazar.", bgColor: "bg-violet-100", rotation: "rotate-[2deg]" },
    { text: "Si pudiera volver atrás, te escogería otra vez… solo para enamorarme de ti por segunda vez.", bgColor: "bg-indigo-100", rotation: "rotate-[-2deg]" },
    { text: "Mi vida, gracias por estos meses. Vos no sos un capítulo… sos mi libro completo.", bgColor: "bg-fuchsia-100", rotation: "rotate-[3deg]" },
    { text: "Qué belleza esto que construimos. Qué bello usted. Qué bello nosotros.", bgColor: "bg-pink-100", rotation: "rotate-[-1deg]" },
    { text: "7 meses y todavía me brillan los ojos cuando veo un mensaje tuyo.", bgColor: "bg-blue-100", rotation: "rotate-[2.5deg]" }
];

const LoveNotes: React.FC = () => (
    <section className="my-8 p-4 sm:p-6 bg-white bg-opacity-70 rounded-xl shadow-lg w-full max-w-2xl">
        <h2 className="font-cursive text-3xl sm:text-4xl text-purple-700 mb-8 text-center">Y Unas Notitas...</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {notes.map((note, index) => (
                <LoveNoteCard key={index} text={note.text} bgColor={note.bgColor} rotation={note.rotation} />
            ))}
        </div>
    </section>
);

// --- Main App Structure ---

const MainContent: React.FC = () => {
    const [timeTogether, setTimeTogether] = useState<TimeTogether>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const startDate = useMemo(() => new Date('2025-04-14T21:20:00'), []);
  
    useEffect(() => {
      const intervalId = setInterval(() => {
        const now = new Date();
        const differenceInTime = now.getTime() - startDate.getTime();
  
        if (differenceInTime > 0) {
          const days = Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
          const hours = Math.floor((differenceInTime / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((differenceInTime / 1000 / 60) % 60);
          const seconds = Math.floor((differenceInTime / 1000) % 60);
          setTimeTogether({ days, hours, minutes, seconds });
        }
      }, 1000);
  
      return () => clearInterval(intervalId);
    }, [startDate]);
    
    const formattedStartDate = "14 de Abril 2025";
    const anniversaryDate = "14 de Noviembre 2025";

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 flex flex-col items-center p-4 sm:p-6 md:p-8 selection:bg-purple-300 overflow-x-hidden" style={{animation: 'fadeIn 1s ease-in'}}>
            <FallingHearts />
            <main className="relative z-10 container mx-auto w-full max-w-4xl flex flex-col items-center">
                <Header startDate={formattedStartDate} anniversaryDate={anniversaryDate} />
                <TimeTogetherCounter time={timeTogether} />
                <PoemSection />
                <PoemSection2 />
                <PoemSection3 />
                <LoveNotes />
                <footer className="text-center py-8 sm:py-12">
                    <p className="font-cursive text-4xl sm:text-5xl text-purple-600 animate-pulse">Te Amo</p>
                </footer>
            </main>
        </div>
    );
};


const App: React.FC = () => {
  return <MainContent />;
};

export default App;
