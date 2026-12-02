import type { CrewDemo } from "./types";

export const crewActors = {
  chef: "Alex Rivera",
  kitchen: "Common Table",
  sousId: "maya-torres",
} as const;

export const crewDemo: CrewDemo = {
  profiles: [
    {
      id: "maya-torres",
      name: "Maya Torres",
      neighborhood: "Fort Greene",
      specialties: ["Prep", "Dinner service", "Pop-ups"],
      bio: "I pick up independent shifts in Brooklyn. I like a clear prep list, a tight handoff, and being on the line when the room fills up.",
      projects: ["Family-style dumpling pop-up · 40 covers", "Friday dinner service · garde manger"],
      availability: "Weekday afternoons and weekend evenings",
    },
    {
      id: "jamie-cho",
      name: "Jamie Cho",
      neighborhood: "Clinton Hill",
      specialties: ["Pastry", "Prep", "Brunch"],
      bio: "Pastry-trained cook with a soft spot for brunch. Comfortable working solo on prep and handing off a station for service.",
      projects: ["Neighborhood bakery · weekend pastry", "Guest brunch · 55 covers"],
      availability: "Mornings and weekends",
    },
    {
      id: "devon-ellis",
      name: "Devon Ellis",
      neighborhood: "Bedford-Stuyvesant",
      specialties: ["Grill", "Dinner service", "Catering"],
      bio: "I work the grill and pick up catering shifts. Happy to jump onto a busy line or help set up a one-night dinner.",
      projects: ["Open-fire dinner · 60 covers", "Off-site catering · grill station"],
      availability: "Thursday through Sunday evenings",
    },
  ],
  shifts: [
    {
      id: "saturday-dinner",
      title: "Saturday dinner service",
      date: "2026-12-12",
      start: "16:00",
      end: "22:00",
      payCents: 18000,
      details: "Help with prep and cover the cold station during a 40-cover dinner.",
      visibility: "open",
    },
  ],
  responses: [],
};
