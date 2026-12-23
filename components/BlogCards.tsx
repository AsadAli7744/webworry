import Link from "next/link";
import { type BlogPost, readMinutes } from "@/data/blog";
import { BlogCover } from "./BlogCover";

/** A grid of article cards, each with its cover photo. */
export function BlogCards({
  items,
  wide = false,
}: {
  items: BlogPost[];
  /** Four cards across on large screens instead of three. */
  wide?: boolean;
}) {
  return (
    <ul className={`bcards${wide ? " four" : ""}`}>
      {items.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <span className="pic">
              <BlogCover cover={post.cover} />
            </span>
            <span className="body">
              <span className="tag">
                {post.group === "service" ? "Service guide" : "For your business"}
              </span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <span className="meta">{readMinutes(post)} min read</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
