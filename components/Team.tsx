import { team } from "@/data/team";
import { Picture } from "./Picture";

/** The two people behind WebWorry, in one photo. */
export function Team() {
  return (
    <section className="team">
      <div className="w">
        <figure>
          <div className="frame">
            <Picture
              name="founders"
              alt="Irfan Ali, on the left, and Asad Ali, on the right, sitting side by side"
              sizes="(max-width: 940px) 100vw, 660px"
            />
            <figcaption aria-hidden="true">
              {team.map((person) => (
                <span key={person.name}>{person.name}</span>
              ))}
            </figcaption>
          </div>
        </figure>
        <div>
          <h2>The people behind WebWorry</h2>
          <p className="lead">
            You deal with the people who plan and build your website, not a call
            center.
          </p>
          <ul>
            {team.map((person) => (
              <li key={person.name}>
                <h3>{person.name}</h3>
                <p className="role">{person.role}, WebWorry</p>
                <p className="line">{person.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
