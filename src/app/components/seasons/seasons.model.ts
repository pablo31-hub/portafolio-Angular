export interface ISeasonResponse {
    items: ISeasons[];
    }
    
    export interface ISeasons {
        id: number,
        episodes: {
            id: number,
            name: string,
            number: number,
            productionCode: string,
        }[],
    }