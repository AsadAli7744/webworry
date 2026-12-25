import { concepts, type ConceptSlug } from "../data/work";
import type { ImageName } from "../data/images";
import { Picture } from "./Picture";

/**
 * Cover for an article, built only from the site's own imagery:
 * a concept on a computer and a phone, three phones together, or a real photo.
 */
export type Cover =
  | { kind: "devices"; concept: ConceptSlug }
  | { kind: "fan"; concepts: [ConceptSlug, ConceptSlug, ConceptSlug] }
  | { kind: "photo"; name: ImageName; alt: string; position?: string };

const tintOf = (slug: ConceptSlug) =>
  concepts.find((item) => item.slug === slug)!.tint;

const labelOf = (slug: ConceptSlug) =>
  concepts.find((item) => item.slug === slug)!.label.toLowerCase();

export function BlogCover({
  cover,
  hero = false,
}: {
  cover: Cover;
  /** Larger version at the top of an article. */
  hero?: boolean;
}) {
  if (cover.kind === "photo") {
    return (
      <Picture
        name={cover.name}
        alt={cover.alt}
        priority={hero}
        sizes={hero ? "(max-width: 700px) 100vw, 54vw" : "(max-width: 700px) 120px, (max-width: 1180px) 50vw, 400px"}
        style={cover.position ? { objectPosition: cover.position } : undefined}
      />
    );
  }

  if (cover.kind === "devices") {
    const kind = labelOf(cover.concept);
    return (
      <div className="pcov" style={{ background: tintOf(cover.concept) }}>
        <div className="pcov-in">
          <div className="pl">
            <Picture
              name={`${cover.concept}-desk`}
              alt={`Concept ${kind} website on a computer`}
              priority={hero}
              sizes={hero ? "(max-width: 700px) 90vw, 40vw" : "(max-width: 700px) 160px, 320px"}
            />
          </div>
          <div className="pp">
            <Picture
              name={`${cover.concept}-phone`}
              alt={`Concept ${kind} website on a phone`}
              priority={hero}
              sizes={hero ? "200px" : "(max-width: 700px) 40px, 90px"}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pcov" style={{ background: tintOf(cover.concepts[1]) }}>
      <div className="pcov-in fan3">
        {cover.concepts.map((slug, index) => (
          <div className={`pf pf${index}`} key={slug}>
            <Picture
              name={`${slug}-phone`}
              alt={`Concept ${labelOf(slug)} website on a phone`}
              priority={hero}
              sizes={hero ? "200px" : "(max-width: 700px) 40px, 110px"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
