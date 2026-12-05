// import { useContext } from "react";
// import { LanguageContext } from "./LanguageContext";

// export default function Header() {
//   const { language, setLanguage, texts } = useContext(LanguageContext);

//   return (
//     <header className="bg-white shadow">
//       <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
//         {/* Menu links */}
//         <div className="flex items-center gap-6">
//           <h1 className="text-lg font-bold text-gray-800">
//             {texts[language].home}
//           </h1>
//           <p className="text-gray-600 hover:text-blue-600 cursor-pointer">
//             {texts[language].about}
//           </p>
//           <p className="text-gray-600 hover:text-blue-600 cursor-pointer">
//             {texts[language].contact}
//           </p>
//         </div>
//         <div className="flex gap-2">
//           <button
//             onClick={() => setLanguage("ru")}
//             className={`px-3 py-1 rounded ${
//               language === "ru" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
//             }`}
//           >
//             Ru
//           </button>
//           <button
//             onClick={() => setLanguage("uz")}
//             className={`px-3 py-1 rounded ${
//               language === "uz" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
//             }`}
//           >
//             Uz
//           </button>
//           <button
//             onClick={() => setLanguage("tj")}
//             className={`px-3 py-1 rounded ${
//               language === "tj" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
//             }`}
//           >
//             Tj
//           </button>
//         </div>
//       </nav>
//     </header>
//   );
// }

const scrollToBlock = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Header({ clinic, subtitle, tabs = [], activeTab, onTab, onLogout }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="rainbow" />
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4">
        <div className="min-w-0">
          <p className="text-xl font-extrabold text-cyan-700">🦷 {clinic}</p>
          <p className="text-xs break-all text-slate-500">{subtitle}</p>
        </div>

        {onLogout ? (
          <button type="button" className="btn btn-light" onClick={onLogout}>Выйти</button>
        ) : (
          <nav className="flex items-center gap-4 text-sm font-semibold text-slate-600">
            <button type="button" onClick={() => scrollToBlock('services')} className="hover:text-cyan-700">Услуги</button>
            <button type="button" onClick={() => scrollToBlock('steps')} className="hidden hover:text-cyan-700 sm:inline">Как записаться</button>
            <button type="button" onClick={() => scrollToBlock('login')} className="btn btn-primary">Кабинет</button>
          </nav>
        )}
      </div>

      {tabs.length > 0 && (
        <nav className="container-page flex gap-2 overflow-x-auto pb-3">
          {tabs.map(([key, label]) => (
            <button type="button" key={key} onClick={() => onTab(key)} className={`tab ${activeTab === key ? 'tab-active' : ''}`}>
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}