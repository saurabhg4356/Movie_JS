abstract class FilmMember{
    abstract getDetails():void
    abstract getRole():void
}
class Director extends FilmMember{
    getDetails(): void {
        console.log("Director Details");
        
    }
    getRole(): void {
        console.log("Director Roles");
        
    }
}

class Performer extends FilmMember{
    getDetails(): void {
        console.log("Performaer Details");
        
    }
    getRole(): void {
        console.log("Performer Role");
        
    }
}
const d = new Director()
d.getDetails()
d.getRole()

const p = new Performer()
p.getDetails()

p.getRole()