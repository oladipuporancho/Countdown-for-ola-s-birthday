import { useEffect, useState } from 'react';
import { Cake, Gift, PartyPopper, Sparkles } from 'lucide-react';
import  ola  from "../src/assets/background.jpg"

function App() {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const targetDate = new Date('2025-11-17T00:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
        });
        setShowConfetti(true);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeRemaining({ days, hours, minutes, seconds, isExpired: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const Confetti = () => {
    const confettiPieces = Array.from({ length: 50 }, (_, i) => i);
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
        {confettiPieces.map((i) => (
          <div
            key={i}
            className="confetti-piece absolute"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              backgroundColor: ['#ff6b9d', '#c44569', '#ffa502', '#f6e58d', '#95afc0', '#4bcffa'][
                Math.floor(Math.random() * 6)
              ],
            }}
          />
        ))}
      </div>
    );
  };

  const CountdownBox = ({ value, label }) => (
    <div className="countdown-box bg-white/20 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/30 transform hover:scale-105 transition-transform duration-300">
      <div className="text-5xl md:text-7xl font-bold text-white countdown-number mb-2">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-sm md:text-lg text-white/90 uppercase tracking-wider font-semibold">
        {label}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-image">
      {showConfetti && <Confetti />}

      <div className="floating-balloon balloon-1">🎈</div>
      <div className="floating-balloon balloon-2">🎉</div>
      <div className="floating-balloon balloon-3">🎊</div>
      <div className="floating-balloon balloon-4">🎁</div>
      <div className="floating-balloon balloon-5">🎈</div>
      <div className="floating-balloon balloon-6">🎉</div>

      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10">
        {timeRemaining.isExpired ? (
          <div className="text-center animate-fade-in">
            <div className="mb-8 relative">
              <img
                src={ola}
                alt="Olaitan"
                className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-8 border-white shadow-2xl mx-auto animate-bounce-slow"
              />
              <div className="absolute -top-4 -right-4 animate-spin-slow">
                <Sparkles className="w-16 h-16 text-yellow-300" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-pulse-slow flex items-center justify-center gap-4 flex-wrap">
              <PartyPopper className="w-12 h-12 md:w-16 md:h-16" />
              <span>Happy Birthday, Olaitan!</span>
              <Cake className="w-12 h-12 md:w-16 md:h-16" />
            </h1>
            <p className="text-2xl md:text-4xl text-white/90 font-semibold mt-4">
              Wishing you an amazing year ahead! 🎂
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Gift className="w-12 h-12 text-yellow-300 animate-bounce" />
              <PartyPopper className="w-12 h-12 text-pink-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
              <Sparkles className="w-12 h-12 text-blue-300 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        ) : (
          <div className="text-center w-full max-w-5xl">
            <div className="mb-8 relative inline-block right-[100px] md:right-[-30%]">
              <img
                src={ola}
                alt="Olaitan"
                className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-8 border-white shadow-2xl profile-glow"
              />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-3 flex-wrap">
              <Cake className="w-10 h-10 md:w-12 md:h-12" />
              <span>Olaitan's Birthday Countdown</span>
              <Gift className="w-10 h-10 md:w-12 md:h-12" />
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-12 font-medium">
              November 17, 2025
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
              <CountdownBox value={timeRemaining.days} label="Days" />
              <CountdownBox value={timeRemaining.hours} label="Hours" />
              <CountdownBox value={timeRemaining.minutes} label="Minutes" />
              <CountdownBox value={timeRemaining.seconds} label="Seconds" />
            </div>

            <div className="flex justify-center gap-6 text-white/80">
              <PartyPopper className="w-8 h-8 animate-bounce" />
              <Sparkles className="w-8 h-8 animate-pulse" />
              <PartyPopper className="w-8 h-8 animate-bounce" style={{ animationDelay: '0.3s' }} />
            </div>
          </div>
        )}

        <footer className="absolute bottom-4 text-white/70 text-sm md:text-base font-medium">
          Made with ❤️ by Rancho
        </footer>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        .floating-balloon {
          position: absolute;
          font-size: 3rem;
          animation: float 3s ease-in-out infinite;
          opacity: 0.6;
        }

        .balloon-1 { top: 10%; left: 10%; animation-delay: 0s; }
        .balloon-2 { top: 20%; right: 15%; animation-delay: 0.5s; }
        .balloon-3 { bottom: 20%; left: 15%; animation-delay: 1s; }
        .balloon-4 { bottom: 30%; right: 10%; animation-delay: 1.5s; }
        .balloon-5 { top: 60%; left: 5%; animation-delay: 2s; }
        .balloon-6 { top: 40%; right: 5%; animation-delay: 2.5s; }

        .countdown-number {
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.5),
                       0 0 40px rgba(255, 255, 255, 0.3);
        }

        .profile-glow {
          box-shadow: 0 0 40px rgba(255, 255, 255, 0.4),
                      0 0 80px rgba(255, 255, 255, 0.2);
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px rgba(255, 255, 255, 0.4), 0 0 80px rgba(255, 255, 255, 0.2); }
          50% { box-shadow: 0 0 60px rgba(255, 255, 255, 0.6), 0 0 120px rgba(255, 255, 255, 0.3); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        .confetti-piece {
          width: 10px;
          height: 10px;
          animation: confetti-fall linear infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        @media (max-width: 768px) {
          .floating-balloon {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
