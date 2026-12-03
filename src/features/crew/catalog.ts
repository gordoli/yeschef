import { cookPortfolios } from "@mocks/crew-portfolios";
import { crewDemo, crewActors } from "@mocks/crew";

export { crewActors };

export function findCookPortfolio(id: string) {
  return cookPortfolios[id];
}

export function findCook(id: string) {
  return crewDemo.profiles.find((profile) => profile.id === id);
}

const servicePhoto = { src: "/photos/cooks-on-the-line.webp", alt: "A plated dish at a busy restaurant pass" };

const cookWorkPhotos: Record<string, typeof servicePhoto> = {
  "maya-torres": { src: "/photos/pop-up-prep.webp", alt: "Dumplings being folded and lined up for a pop-up" },
  "jamie-cho": { src: "/photos/neighborhood-cafe.webp", alt: "Croissants and pastries at a bakery counter" },
  "devon-ellis": servicePhoto,
};

export function cookWorkPhoto(id: string) {
  return cookWorkPhotos[id] ?? servicePhoto;
}
