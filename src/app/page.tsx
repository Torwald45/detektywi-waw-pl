export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-7xl md:text-8xl tracking-wider text-white mb-8">
        Prywatny detektyw Warszawa
      </h1>
      <a
        href="tel:+48783064940"
        className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl md:text-7xl tracking-wider text-[#B49938] hover:text-[#c9a84c] transition-colors"
      >
        783 064 940
      </a>
    </main>
  );
}
