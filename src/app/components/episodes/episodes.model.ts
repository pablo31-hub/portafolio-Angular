


export interface IEpisodesResponse{
    items:IEpisodes[];
    total: number,
    page: number,
    size: number,
    pages: number,
}


export interface IEpisodes {
    
        id: number,
        name: string,
        number: number,
        airDate: string,
        productionCode: string,
        duration: number,   
        season: {
          id: number,
        },
        createdAt: string,
        broadcastCode: string,
        
      
}