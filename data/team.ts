/** The people shown on the About page. Add a photo by setting `photo` to a file in public/images/team. */
export type Person = {
  name: string;
  role: string;
  line: string;
  photo?: { src: string; width: number; height: number };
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
