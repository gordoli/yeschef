import { crewDemo, crewActors } from "@mocks/crew";

export { crewActors };

export function findCook(id: string) {
  return crewDemo.profiles.find((profile) => profile.id === id);
}
