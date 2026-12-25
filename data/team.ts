/** The people shown on the About page, in the order they sit in public/images/founders.webp, left to right. */
export type Person = {
  name: string;
  role: string;
  line: string;
};

export const team: Person[] = [
  {
    name: "Irfan Ali",
    role: "CEO",
    line: "Keeps every project clear on price, simple in scope and focused on what your customers need.",
  },
  {
    name: "Asad Ali",
    role: "CTO",
    line: "Builds each website to load fast, work on every phone and be easy to find.",
  },
];

/** Shown on articles. */
export const teamByline = `WebWorry, the team of ${team
  .map((person) => person.name)
  .join(" and ")}`;
