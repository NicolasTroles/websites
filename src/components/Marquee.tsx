const words = [
  'Assoalhos',
  'Tacos',
  'Decks',
  'Mármore',
  'Granito',
  'Mosaico',
  'Porcelanato',
  'Sinteco',
  'Cera',
  'Reformas',
];

/** Ticker with the materials Marcos works with. Decorative; the list is repeated in Services. */
export function Marquee() {
  const row = [...words, ...words];
  return (
    <div aria-hidden="true" className="marquee bg-copper text-paper overflow-hidden py-4">
      <div className="marquee-track flex">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <li
                key={`${copy}-${i}`}
                className="font-display flex items-center text-3xl font-bold tracking-wide uppercase"
              >
                <span className="px-6">{w}</span>
                <span className="text-wood/60">/</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
