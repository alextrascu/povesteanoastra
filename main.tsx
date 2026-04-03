/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Home, Image as ImageIcon, Mail, Users, Send, X } from 'lucide-react';

// Questions data
const QUESTIONS = [
  { q: "Care e numele pe care vrem sa l punem copilului nostru daca va fi baiat?", a: "aron" },
  { q: "Care e numele pe care vrem sa l punem copilului nostru daca va fi fata?", a: "clara" },
  { q: "Care este numarul tau norocos?", a: "17" },
  { q: "Care e fast food-ul nostru preferat?(Hint:Nu e mec!)", a: "taco bell" },
  { q: "Cati copii ne dorim sa avem?", a: "3" }
];

// Floating Heart Component
const FloatingHeart = ({ delay = 0, x = 0, size = 24 }) => (
  <motion.div
    initial={{ y: '110vh', opacity: 0, x }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 1, 1, 0],
      x: x + Math.sin(delay) * 50 
    }}
    transition={{ 
      duration: 10 + Math.random() * 10, 
      repeat: Infinity, 
      delay,
      ease: "linear"
    }}
    className="absolute pointer-events-none text-love-300/40"
    style={{ fontSize: size }}
  >
    <Heart fill="currentColor" size={size} />
  </motion.div>
);

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState({ q: '', a: '' });
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('Home');

  // Randomize question on mount
  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * QUESTIONS.length);
    setCurrentQuestion(QUESTIONS[randomIdx]);
  }, []);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.toLowerCase().trim() === currentQuestion.a.toLowerCase()) {
      setIsUnlocked(true);
      setShowModal(false);
      setError('');
    } else {
      setError("raspuns gresit, printesa mea! mai incearca o data!");
    }
  };

  const hearts = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      delay: i * 0.8,
      x: Math.random() * 100 + 'vw',
      size: 16 + Math.random() * 32
    }));
  }, []);

  if (!isUnlocked) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-love-50 flex flex-col items-center justify-center p-6">
        {/* Background Animation */}
        {hearts.map(h => (
          <FloatingHeart key={h.id} delay={h.delay} x={h.x} size={h.size} />
        ))}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center max-w-2xl"
        >
          <h1 className="font-romantic text-6xl md:text-8xl text-love-600 mb-6 drop-shadow-sm">
            Bine ai venit, Iubita mea!
          </h1>
          <p className="text-love-800 text-lg md:text-xl mb-12 font-medium">
            Acesta este locul care ne va aduce mai aproape in aceasta perioada grea. Pentru a putea accesa site-ul, 
            trebuie să răspunzi corect la o întrebare legată de relația noastră.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="bg-love-500 hover:bg-love-600 text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg transition-colors flex items-center gap-2 mx-auto"
          >
            Arată întrebarea
            <Heart size={20} fill="currentColor" />
          </motion.button>
        </motion.div>

        {/* Question Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 fog-overlay"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full border-4 border-love-100 relative"
              >
                <button 
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 text-love-300 hover:text-love-500 transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-love-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="text-love-500" fill="currentColor" />
                  </div>
                  <h2 className="text-2xl font-bold text-love-700 mb-2">Întrebarea Noastră</h2>
                  <p className="text-love-600 italic">"{currentQuestion.q}"</p>
                </div>

                <form onSubmit={handleVerify} className="space-y-4">
                  <div>
                    <input
                      autoFocus
                      type="text"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="Scrie răspunsul aici..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-love-100 focus:border-love-400 focus:outline-none text-center text-lg text-love-800"
                    />
                  </div>

                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-love-600 font-medium text-sm text-center"
                    >
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-love-500 hover:bg-love-600 text-white py-3 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    Verifică
                    <Send size={18} />
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Main App Content after Unlock
  return (
    <div className="min-h-screen bg-love-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-love-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="text-love-500" fill="currentColor" size={24} />
            <span className="font-romantic text-2xl text-love-600 font-bold">Povestea Noastră</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {[
              { name: 'Home', icon: Home },
              { name: 'Gallery', icon: ImageIcon },
              { name: 'Letters', icon: Mail },
              { name: 'Us', icon: Users }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center gap-2 font-medium transition-colors ${
                  activeTab === item.name ? 'text-love-600' : 'text-love-400 hover:text-love-500'
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Icon (Simplified) */}
          <div className="md:hidden text-love-500">
            <Heart fill="currentColor" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="py-12 text-center"
          >
            {activeTab === 'Home' && (
              <div className="space-y-8">
                <h2 className="font-romantic text-5xl text-love-600">Bine ai venit acasă, iubito!</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-love-100 flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 bg-love-100 rounded-full flex items-center justify-center">
                      <Heart className="text-love-500" fill="currentColor" />
                    </div>
                    <h3 className="text-xl font-bold text-love-800">Ești pregătită?</h3>
                    <p className="text-love-600">Fiecare colț al acestui site ascunde o mică parte din noi.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-love-100 flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 bg-love-100 rounded-full flex items-center justify-center">
                      <Users className="text-love-500" fill="currentColor" />
                    </div>
                    <h3 className="text-xl font-bold text-love-800">Noi doi</h3>
                    <p className="text-love-600">O călătorie care abia a început și care nu se va termina niciodată.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'Home' && (
              <div className="py-20">
                <h2 className="text-3xl font-bold text-love-700 mb-4 italic">Secțiunea {activeTab}</h2>
                <p className="text-love-500 text-lg">Această secțiune va fi populată curând cu amintirile noastre...</p>
                <div className="mt-8 flex justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart size={48} className="text-love-200" fill="currentColor" />
                  </motion.div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-love-400 text-sm">
        <p>Creat cu toată dragostea din lume ❤️ {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
