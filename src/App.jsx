import { useState } from "react";
import pic from "./picture/Pic.jpeg";

export default function CoffeeInviteApp() {
  const [popupMessage, setPopupMessage] = useState("");

  const handleCoffeeClick = () => {
    setPopupMessage(`☕ Thanks for accepting my proposal 😄❤️

✨ Maybe this little coffee plan is the beginning of a beautiful new friendship ✨

I’m really excited to know you better, share laughs, create memories, and start something special together 🌙💫

Please give him your approval and let this beautiful friendship begin 💙✨

See you soon ☕😊`);
  };

  const handleDinnerClick = () => {
    setPopupMessage(`🍽️ Thanks for accepting my proposal 😄❤️

✨ Maybe this Friday dinner becomes the start of an amazing friendship bond ✨

Looking forward to spending beautiful moments together, talking for hours, and creating lovely memories 🌙💫

Please give him your approval and let this beautiful friendship grow 💙✨

🍽️😊`);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-slate-900 to-cyan-950 text-white overflow-hidden relative flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.20),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.20),transparent_35%)]"></div>

        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-300/40 blur-sm animate-pulse"
            style={{
              width: `${Math.random() * 10 + 4}px`,
              height: `${Math.random() * 10 + 4}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-30 w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-cyan-400/20 rounded-3xl shadow-2xl p-6 md:p-8 text-center">
        <p className="text-cyan-200 text-lg md:text-xl tracking-wide mb-4 animate-pulse">
          ✨ Maybe this is the start of a beautiful bond ✨
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-300 to-blue-400 text-transparent bg-clip-text">
          Friday Night? 🌙
        </h1>

        <p className="text-gray-200 text-lg leading-relaxed mb-8">
          Tomorrow feels like a perfect night for good conversations, laughter, and making new memories together 😄
        </p>

        <div className="flex justify-center mb-8 relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>

          <img
            src={pic}
            alt="Special Person"
            className="relative z-10 w-44 h-44 md:w-52 md:h-52 object-cover rounded-full border-4 border-cyan-300 shadow-2xl shadow-cyan-500/40 hover:scale-105 transition duration-500 aspect-square"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <button
            onClick={handleCoffeeClick}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/40"
          >
            Coffee Friday Night ☕
          </button>

          <button
            onClick={handleDinnerClick}
            className="bg-gradient-to-r from-blue-500 to-cyan-600 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/40"
          >
            Dinner Friday Night 🍽️
          </button>
        </div>

        

        {popupMessage && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
            <div className="bg-slate-900 border border-cyan-400/30 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl animate-pulse">
              <h2 className="text-2xl font-bold text-cyan-300 mb-4">
                New Friendship Bond ✨
              </h2>

              <p className="text-gray-200 whitespace-pre-line leading-relaxed mb-6">
                {popupMessage}
              </p>

              <button
                onClick={() => setPopupMessage("")}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300"
              >
                Close 💙
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
