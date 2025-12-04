import React, { useState } from 'react';
import { ChevronRight, BookOpen, BarChart3, Settings, Menu } from 'lucide-react';

// Import Google Font Itim
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Itim&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

const SahalApp = () => {
  const [currentPage, setCurrentPage] = useState('welcome');

  // Welcome Page
  const WelcomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-yellow-200 to-lime-200 flex flex-col items-center justify-between p-8 relative overflow-hidden">
      <div className="absolute top-20 right-10 w-32 h-32 bg-lime-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-yellow-400 rounded-full opacity-30"></div>

      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 max-w-md">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Tout est facile<br />avec Sahal
        </h1>
        <p className="text-gray-700 mb-8">
          Plateforme éducative moderne pour accompagner votre parcours d'apprentissage
        </p>

        <div className="mb-8 flex justify-center">
          <img
            src="/welcome-illustration.png"
            alt="Learning illustration"
            className="w-80 h-auto"
          />
        </div>
      </div>

      <button
        onClick={() => setCurrentPage('filiere')}
        className="bg-gray-800 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-gray-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-3 z-10 mb-8"
      >
        Commencer
        <ChevronRight size={24} />
      </button>
    </div>
  );

  // FILIERE PAGE
  const FilierePage = () => (
    <div className="min-h-screen bg-white relative overflow-hidden">

      <img
        src="/shape-top.png"
        className="absolute top-0 right-0 w-full h-auto pointer-events-none"
        style={{ maxHeight: "30vh" }}
      />

      <div className="relative z-10 px-8 pt-32">
        <div className="max-w-md mx-auto">
          <h2 className="text-5xl font-bold text-black mb-4 leading-tight">Votre Fillière</h2>
          <p className="text-gray-600 text-lg mb-16">
            Choisissez les fillière pour<br />commencer l'education
          </p>

          <div className="space-y-5">
            {/* Button 1 */}
            <button
              onClick={() => setCurrentPage('niveau')}
              className="w-full text-black font-bold py-5 px-8 text-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              style={{ backgroundColor: "#B5E831", borderRadius: "20px" }}
            >
              Gestion Entreprise
            </button>

            {/* Button 2 */}
            <button
              onClick={() => setCurrentPage('niveau')}
              className="w-full text-black font-bold py-5 px-8 text-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              style={{ backgroundColor: "#E8D831", borderRadius: "20px" }}
            >
              Développement digital
            </button>
          </div>
        </div>
      </div>

      <img
        src="/shape-bottom.png"
        className="absolute bottom-0 left-0 w-full h-auto"
        style={{ maxHeight: "50vh" }}
      />

      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center">
        <div className="w-64">
          <img src="/mascot.png" className="w-full" />
        </div>
      </div>
    </div>
  );

  // NIVEAU PAGE (NEW DESIGN LIKE FILIERE)
  const NiveauPage = () => (
    <div className="min-h-screen bg-white relative overflow-hidden">

      <img
        src="/shape-top.png"
        className="absolute top-0 right-0 w-full h-auto pointer-events-none"
        style={{ maxHeight: "30vh" }}
      />

      <div className="relative z-10 px-8 pt-32">
        <div className="max-w-md mx-auto">
          <h2 className="text-5xl font-bold text-black mb-4">Niveau d'Éducation</h2>
          <p className="text-gray-600 text-lg mb-16">
            Choisissez votre année d’étude
          </p>

          <div className="space-y-5">
            {/* Year 1 */}
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="w-full text-black font-bold py-5 px-8 text-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              style={{ backgroundColor: "#B5E831", borderRadius: "20px" }}
            >
              Première année
            </button>

            {/* Year 2 */}
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="w-full text-black font-bold py-5 px-8 text-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              style={{ backgroundColor: "#E8D831", borderRadius: "20px" }}
            >
              Deuxième année
            </button>
          </div>
        </div>
      </div>

      <img
        src="/shape-bottom.png"
        className="absolute bottom-0 left-0 w-full h-auto"
        style={{ maxHeight: "50vh" }}
      />

      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center">
        <div className="w-64">
          <img src="/mascot.png" className="w-full" />
        </div>
      </div>
    </div>
  );

  // DASHBOARD PAGE
  const DashboardPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 to-lime-50">
      <div className="bg-white shadow-md p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Sahal</h1>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={28} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-lime-300 to-lime-200 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Gestion des données</h3>
            <p className="text-gray-700 mb-6">Gérez vos informations académiques</p>
            <button className="bg-gray-800 text-white px-6 py-3 rounded-full">
              Accéder
            </button>
          </div>

          <div className="bg-gradient-to-br from-yellow-300 to-yellow-200 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Gestion des étudiants</h3>
            <p className="text-gray-700 mb-6">Suivez les progrès de vos étudiants</p>
            <button className="bg-gray-800 text-white px-6 py-3 rounded-full">
              Accéder
            </button>
          </div>
        </div>

        <div
          className="bg-white rounded-3xl shadow-xl p-6 fixed bottom-0 left-0 right-0 mx-auto max-w-md"
          style={{ width: "100%" }}
        >
          <div className="flex justify-around items-center">
            <button className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-xl">
              <BookOpen size={28} />
              <span>Cours</span>
            </button>

            <button className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-xl">
              <BarChart3 size={28} />
              <span>Stats</span>
            </button>

            <button className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-xl">
              <Settings size={28} />
              <span>Réglages</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );

  // ROUTING
  const renderPage = () => {
    if (currentPage === 'welcome') return <WelcomePage />;
    if (currentPage === 'filiere') return <FilierePage />;
    if (currentPage === 'niveau') return <NiveauPage />;
    if (currentPage === 'dashboard') return <DashboardPage />;
  };

  return (
    <div className="font-sans" style={{ fontFamily: "'Itim', cursive" }}>
      {renderPage()}

      {currentPage !== 'welcome' && currentPage !== 'dashboard' && (
        <button
          onClick={() => {
            const pages = ['welcome', 'filiere', 'niveau', 'dashboard'];
            const index = pages.indexOf(currentPage);
            if (index > 0) setCurrentPage(pages[index - 1]);
          }}
          className="fixed bottom-8 left-8 bg-gray-800 text-white p-4 rounded-full shadow-xl hover:bg-gray-700 z-50"
        >
          ← Retour
        </button>
      )}

    </div>
  );
};

export default SahalApp;
