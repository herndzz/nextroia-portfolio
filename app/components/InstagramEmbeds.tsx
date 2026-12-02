const posts = [
  {
    id: "DUZeEj0jnUd",
    title: "Post em destaque",
    description: "Conteúdo da Nextroia sobre serviços e atualizações.",
    href: "https://www.instagram.com/p/DUZeEj0jnUd/",
  },
  {
    id: "DNQz0g-uX4p",
    title: "Post recente",
    description: "Dicas práticas de informática e manutenção no dia a dia.",
    href: "https://www.instagram.com/p/DNQz0g-uX4p/",
  },
];

export default function InstagramEmbeds() {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      {posts.map((post) => (
        <article key={post.id} className="rounded-2xl border border-white/10 bg-[#181A1D] p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-[#F2F4F7]">{post.title}</h3>
            <span className="rounded-full border border-white/15 bg-[#22262C] px-2.5 py-1 text-xs text-[#9AA4B2]">Instagram</span>
          </div>
          <p className="mt-3 text-sm text-[#9AA4B2]">{post.description}</p>
          <a
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
          >
            Abrir post no Instagram
          </a>
        </article>
      ))}
    </div>
  );
}
