class Movie{
    name:string
    movieId:number
    ticketPrice:number

    constructor(name:string,movieId:number,ticketPrice:number){
        this.name = name
        this.movieId = movieId
        this.ticketPrice = ticketPrice
    }
    displayDetails():void{
        console.log("Movie Name "+this.name+" Movie Id"+this.movieId+" Ticket Price"+this.ticketPrice);

        
    }
}

const m = new Movie("Sholay",101,2000)
m.displayDetails()