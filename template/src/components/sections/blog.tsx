const posts = [
  {
    title: "Build notes",
    description: "Use this slot for launch posts, technical writeups, or product notes.",
  },
  {
    title: "Tutorials",
    description: "Add walkthroughs, lessons learned, or small guides you want people to find.",
  },
  {
    title: "Reading list",
    description: "Collect links, references, or any writing you want to keep near the portfolio.",
  },
];

export default function Blog() {
  return (
    <section id="blog">
      <div className="flex items-center py-2 px-4 border-b border-dashed border-border">
        <h2 className="text-2xl font-semibold flex items-center">blog.</h2>
      </div>

      <div className="p-4">
        <p className="max-w-2xl text-sm text-muted-foreground leading-relaxed">
          A lightweight space for writing, experiments, and anything you want
          to point people toward from the portfolio.
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-2xl border border-dashed border-border bg-muted/20 p-4"
            >
              <h3 className="text-sm font-semibold text-foreground">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {post.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
