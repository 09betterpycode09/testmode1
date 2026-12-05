import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Base({ clinic, header, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header clinic={clinic} {...header} />
      <main className="flex-1">{children}</main>
      <Footer clinic={clinic} />
    </div>
  );
}
