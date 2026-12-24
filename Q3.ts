class Actors{
    name:string
    actorId:number
    role:string
    address:string

    constructor(name:string,actorId:number,role:string,address:string){
        this.name = name
        this.actorId = actorId
        this.role = role
        this.address = address

    }
    display():void{
        console.log("Movie Name "+this.name+", Actor ID : "+this.actorId+", Role :"+this.role+" , Address :"+this.address);
        
    }
}
const actor2 =  new Actors("Saurabh",1,"ScreenPlay","Borivali")
actor2.display()



class Cinema{
    static totalMovies:number = 0
    movieList:Actor[] = []

    addtotalMovies(){
        Cinema.totalMovies = Cinema.totalMovies + 1
    }
    addMovieList(actor:Actor){
        this.movieList.push(actor)
        this.addtotalMovies()
        console.log(Cinema.totalMovies);
        console.log(this.movieList);
        
        
    }
}
const c = new Cinema()
c.addMovieList(actor2)
