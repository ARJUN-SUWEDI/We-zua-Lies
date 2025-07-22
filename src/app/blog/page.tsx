import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

async function getPosts() {
  const files = fs.readdirSync(path.join(process.cwd(), 'posts'));

  const posts = await Promise.all(
    files.map(async (filename) => {
      const slug = filename.replace('.mdx', '');
      const markdownWithMeta = fs.readFileSync(
        path.join(process.cwd(), 'posts', filename),
        'utf-8'
      );
      
      // We are not using gray-matter's `data` field here,
      // as we are exporting metadata from the MDX file itself.
      // However, we still need to parse the file to get the content.
      const { content } = matter(markdownWithMeta);
      
      // Dynamically import the MDX file to get the metadata
      const postModule = await import(`../../../../posts/${filename}`);
      const metadata = postModule.metadata;

      return {
        slug,
        metadata,
      };
    })
  );

  return posts.sort((a, b) => new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime());
}

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Blog & Learning Journal
        </h1>
        <div className="max-w-3xl mx-auto">
          {posts.map((post) => (
            <article key={post.slug} className="mb-12">
              <h2 className="text-2xl font-bold mb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.metadata.title}
                </Link>
              </h2>
              <p className="text-muted-foreground text-sm mb-2">
                {new Date(post.metadata.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })} by {post.metadata.author}
              </p>
              <p className="text-muted-foreground mb-4">{post.metadata.description}</p>
              <Link href={`/blog/${post.slug}`} className="text-primary font-semibold hover:underline">
                Read more &rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
} 