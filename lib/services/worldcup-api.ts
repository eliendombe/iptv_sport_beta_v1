/**
 * World Cup match service
 *
 * Ce fichier fournit un service simple pour les matchs en direct et à venir.
 * Il est volontairement autonome pour résoudre l'import manquant.
 */

export interface WorldCupMatch {
  id: string;
  team1: string;
  team2: string;
  date: string;
  time: string;
  score: string;
  status: "live" | "upcoming" | "finished";
}

const demoMatches: WorldCupMatch[] = [
  {
    id: "match-1",
    team1: "France",
    team2: "Brazil",
    date: "2026-06-11",
    time: "20:00",
    score: "1-1",
    status: "live",
  },
  {
    id: "match-2",
    team1: "Spain",
    team2: "Germany",
    date: "2026-06-12",
    time: "18:00",
    score: "0-0",
    status: "upcoming",
  },
  {
    id: "match-3",
    team1: "Argentina",
    team2: "Portugal",
    date: "2026-06-13",
    time: "21:00",
    score: "0-0",
    status: "upcoming",
  },
  {
    id: "match-4",
    team1: "Italy",
    team2: "England",
    date: "2026-06-13",
    time: "15:00",
    score: "0-0",
    status: "upcoming",
  },
];

export async function fetchLiveMatches(): Promise<WorldCupMatch[]> {
  return demoMatches.filter((match) => match.status === "live");
}

export async function fetchUpcomingMatches(limit = 5): Promise<WorldCupMatch[]> {
  return demoMatches
    .filter((match) => match.status === "upcoming")
    .slice(0, limit);
}
