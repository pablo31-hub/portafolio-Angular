
import { IPagination } from "../utils/pagination.model";

export interface ICharacterResponse {
    info: IPagination,
    items: ICharacter[]
}

export interface ICharacter {
    id: number,
    name: string,
    gender: string,
    status: string,
    species: string,
    createdAt: string,
    image: string,
    info:IPagination,
    episode: string [],
}

export interface ICharacterFilter {
    species: string | null,
    status: string | null,
    gender: string | null,

}



