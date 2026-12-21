/**
 * Personen, die auf der Website genannt werden (Beiträge, Über uns).
 * Nur Angaben, die die Person selbst freigegeben hat; der Kurztext steht je Sprache unter "people".
 */
export interface Person {
  name: string;
  /** Schlüssel des Kurztexts in den Sprachdateien */
  bio: string;
  linkedin: string;
}

export const PEOPLE: Person[] = [
  {
    name: "Sebastian Schweiger",
    bio: "people.sebastianSchweiger",
    linkedin: "https://www.linkedin.com/in/sebastian-schweiger-08236385",
  },
];

export const findPerson = (name: string) => PEOPLE.find((person) => person.name === name);
