import { ClubModel } from "../models/club-model";
import fs from "fs/promises";

const database = [
  { id: 1, name: "Flamengo" },
  { id: 2, name: "Palmeiras" },
  { id: 3, name: "Corinthians" },
  { id: 4, name: "Cruzeiro" },
];

export const findAllClubs = async (): Promise<ClubModel[]> => {
  const data = await fs.readFile("./src/data/clubs.json", "utf-8");
  return JSON.parse(data);
};