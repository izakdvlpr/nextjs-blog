import Link from 'next/link';
import React from 'react';

import PostApi from '../lib/PostApi';

type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  author: {
    name: string;
    picture: string;
  };
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
};

type Props = {
  allPosts: Post[];
};

const Index = ({ allPosts }: Props) => {
  return (
    allPosts.length > 0 &&
    allPosts.map(post => (
      <div key={post.title}>
        <img
          src={post.coverImage}
          alt={post.title}
          style={{ width: 400, height: 400 }}
        />

        <header>
          <Link as={`/posts/${post.slug}`} href="/posts/[slug]">
            <a>{post.title}</a>
          </Link>

          <br />

          <span>{post.date}</span>
        </header>

        <br />

        <footer>
          <p>{post.excerpt}</p>

          <br />

          <b>{post.author.name}</b>
        </footer>

        <br />
      </div>
    ))
  );
};

export default Index;

export const getStaticProps = async () => {
  const allPosts = PostApi.getAllPosts([
    'title',
    'date',
    'slug',
    'author',
    'coverImage',
    'excerpt',
  ]);

  return {
    props: { allPosts },
  };
};
