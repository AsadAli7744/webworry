import { team } from "@/data/team";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

/** The two people behind WebWorry. */
export function Team() {
  return (
    <section className="team">
      <div className="w">
        <h2>The people behind WebWorry</h2>
        <p className="lead">
          You deal with the people who plan and build your website, not a
          call centre.
        </p>
        <ul>
          {team.map((person) => (
            <li key={person.name}>
              <div className="avatar">
                {person.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={person.photo.src}
                    width={person.photo.width}
                    height={person.photo.height}
                    alt={`${person.name}, ${person.role} of WebWorry`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span aria-hidden="true">{initials(person.name)}</span>
                )}
              </div>
              <div className="info">
                <h3>{person.name}</h3>
                <p className="role">{person.role}, WebWorry</p>
                <p className="line">{person.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
