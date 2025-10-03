export interface Units {
  id: string;
  name: string;
  difficulty: "hard" | "medium" | "easy";
  items: {
    name: string;
    completed: boolean;
  }[];
}