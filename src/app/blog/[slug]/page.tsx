import { notFound } from 'next/navigation';
import React from 'react';

// Dynamically import the post
async function getPost(slug: string) {
  try {
    const Post = await import(`../../../../../posts/${slug}.mdx`);
    return Post;
  } catch (error) {
    return notFound();
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const Post = await getPost(params.slug);
  const { metadata, default: Content } = Post;

  return (
    <article className="prose prose-lg dark:prose-invert mx-auto py-24 px-4">
      <h1>{metadata.title}</h1>
      <p className="text-muted-foreground text-base">
        {new Date(metadata.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })} by {metadata.author}
      </p>
      <Content />
    </article>
  );
} 