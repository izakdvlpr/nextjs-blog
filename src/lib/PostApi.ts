import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const postsDirectory = path.join(process.cwd(), 'src', '_posts');

interface Items {
  [key: string]: string;
}

export default class PostApi {
  static getPostSlugs() {
    return fs.readdirSync(postsDirectory);
  }

  static getPostBySlug(slug: string, fields: string[] = []) {
    const realSlug = slug.replace(/\.md$/, '');

    const fullPath = path.join(postsDirectory, `${realSlug}.md`);

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const items: Items = {};

    fields.forEach(field => {
      if (field === 'slug') {
        items[field] = realSlug;
      }

      if (field === 'content') {
        items[field] = content;
      }

      if (data[field]) {
        items[field] = data[field];
      }
    });

    return items;
  }

  static getAllPosts(fields: string[] = []) {
    const slugs = this.getPostSlugs();

    const posts = slugs
      .map(slug => this.getPostBySlug(slug, fields))
      .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));

    return posts;
  }
}
