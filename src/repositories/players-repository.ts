import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "João Silva",
    club: "Flamengo",
    nationality: "Brasil",
    position: "Atacante",
    statistics: {
      Overall: 91,
      Pace: 88,
      Shooting: 90,
      Passing: 82,
      Dribbling: 89,
      Defending: 40,
      Physical: 78,
    },
  },
  {
    id: 2,
    name: "Carlos Mendes",
    club: "Palmeiras",
    nationality: "Brasil",
    position: "Atacante",
    statistics: {
      Overall: 89,
      Pace: 86,
      Shooting: 88,
      Passing: 80,
      Dribbling: 87,
      Defending: 38,
      Physical: 81,
    },
  },
  {
    id: 3,
    name: "Lucas Ferreira",
    club: "São Paulo",
    nationality: "Brasil",
    position: "Meio-campo",
    statistics: {
      Overall: 87,
      Pace: 79,
      Shooting: 80,
      Passing: 90,
      Dribbling: 85,
      Defending: 70,
      Physical: 76,
    },
  },
  {
    id: 4,
    name: "Mateus Oliveira",
    club: "Corinthians",
    nationality: "Brasil",
    position: "Zagueiro",
    statistics: {
      Overall: 86,
      Pace: 72,
      Shooting: 58,
      Passing: 75,
      Dribbling: 70,
      Defending: 89,
      Physical: 90,
    },
  },
  {
    id: 5,
    name: "Pedro Henrique",
    club: "Grêmio",
    nationality: "Brasil",
    position: "Goleiro",
    statistics: {
      Overall: 88,
      Pace: 60,
      Shooting: 40,
      Passing: 72,
      Dribbling: 50,
      Defending: 91,
      Physical: 84,
    },
  },
  {
    id: 6,
    name: "Rafael Costa",
    club: "Internacional",
    nationality: "Brasil",
    position: "Atacante",
    statistics: {
      Overall: 85,
      Pace: 90,
      Shooting: 84,
      Passing: 76,
      Dribbling: 88,
      Defending: 35,
      Physical: 74,
    },
  },
  {
    id: 7,
    name: "Thiago Santos",
    club: "Cruzeiro",
    nationality: "Brasil",
    position: "Meio-campo",
    statistics: {
      Overall: 84,
      Pace: 78,
      Shooting: 79,
      Passing: 85,
      Dribbling: 83,
      Defending: 72,
      Physical: 77,
    },
  },
  {
    id: 8,
    name: "Gabriel Rocha",
    club: "Atlético Mineiro",
    nationality: "Brasil",
    position: "Atacante",
    statistics: {
      Overall: 90,
      Pace: 93,
      Shooting: 89,
      Passing: 81,
      Dribbling: 91,
      Defending: 37,
      Physical: 79,
    },
  },
  {
    id: 9,
    name: "Felipe Martins",
    club: "Botafogo",
    nationality: "Brasil",
    position: "Defensor",
    statistics: {
      Overall: 83,
      Pace: 74,
      Shooting: 55,
      Passing: 73,
      Dribbling: 69,
      Defending: 86,
      Physical: 88,
    },
  },
  {
    id: 10,
    name: "André Lima",
    club: "Vasco",
    nationality: "Brasil",
    position: "Atacante",
    statistics: {
      Overall: 86,
      Pace: 91,
      Shooting: 85,
      Passing: 77,
      Dribbling: 87,
      Defending: 36,
      Physical: 75,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};