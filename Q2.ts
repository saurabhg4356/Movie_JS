class Actor{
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
const actor =  new Actor("Saurabh",1,"ScreenPlay","Borivali")
actor.display()

