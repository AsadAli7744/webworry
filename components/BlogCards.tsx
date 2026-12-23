import Link from "next/link";
import { type BlogPost, imageAlt, readMinutes } from "@/data/blog";
import { Picture } from "./Picture";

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
              <Picture
                name={post.image}
                alt={imageAlt(post)}
                sizes="(max-width: 700px) 120px, (max-width: 1180px) 50vw, 400px"
              />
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
