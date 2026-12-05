const CONTACTS = { phone: '+992 98 765 43 21', address: 'Адрес: Центр Гулякандоз' };

export default function Footer({ clinic }) {
  return (
    <footer className="mt-12 bg-slate-900 text-slate-300">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">🦷 {clinic}</p>
          <p className="mt-2 text-sm">Стоматология для всей семьи с онлайн-записью.</p>
        </div>
        <div className="text-sm">
          <p className="font-bold text-white">Контакты</p>
          <p className="mt-2">📞 <a href={`tel:${CONTACTS.phone.replaceAll(' ', '')}`} className="hover:text-white">{CONTACTS.phone}</a></p>
          <p>📍 {CONTACTS.address}</p>
        </div>
        <div className="text-sm">
          <p className="font-bold text-white">Важно</p>
          <p className="mt-2">При сильном отёке, затруднённом дыхании или глотании срочно вызывайте скорую помощь.</p>
        </div>
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs">© {new Date().getFullYear()} {clinic}</p>
    </footer>
  );
}