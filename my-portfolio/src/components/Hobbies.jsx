// To add a photo, put it in public/assets and set image: "/assets/your-photo.jpg".
const HOBBIES = [
  {
    title: "Sports",
    image: "/assets/track-and-field.png",
    description: "I was a track and field athlete at Wentworth Institute of Technology, where I held the records in long jump and triple jump. I still play volleyball from time to time.",
  },
  {
    title: "Video Games",
    image: "/assets/tahm-kench-league.webp",
    imageSize: "w-full max-w-sm sm:w-96",
    description: "I like video games, and I mostly play League of Legends. My favorite character is Tahm Kench.",
  },
  {
    title: "Technology",
    image: "/assets/technology-web.jpg",
    description: "I enjoy programming and discovering new technologies, and I recently started building with AI more often.",
  },
  {
    title: "Faith & Church History",
    image: "/assets/christian-cross.webp",
    imageSize: "w-full max-w-sm sm:w-96",
    description: "I enjoy learning about the Christian faith and church history.",
  },
];

export default function Hobbies() {
  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-16">
      <a href="#about" className="font-mono text-sm text-forest hover:text-ink-deep transition-colors">
        ← Back to portfolio
      </a>

      <h1 className="text-5xl md:text-6xl font-black text-ink-deep tracking-tight mt-10 mb-4">
        More about me
      </h1>

      <div className="divide-y divide-sage">
        {HOBBIES.map((h) => (
          <section key={h.title} className="flex flex-col sm:flex-row-reverse items-center gap-8 py-12">
            {h.image ? (
              <img
                src={h.image}
                alt={h.title}
                className={`shrink-0 h-auto rounded-lg border-2 border-olive transition-transform duration-300 hover:rotate-3 ${h.imageSize ?? "w-48"}`}
              />
            ) : (
              <div className="shrink-0 w-48 h-64 rounded-lg border-2 border-dashed border-olive bg-mint/40 flex items-center justify-center">
                <span className="font-mono text-xs text-forest">Photo soon</span>
              </div>
            )}
            <div className="sm:flex-1 text-center sm:text-left">
              <h2 className="font-mono text-xl font-bold text-ink-deep uppercase tracking-widest mb-3">
                {h.title}
              </h2>
              <p className="text-ink-soft leading-relaxed">{h.description}</p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
