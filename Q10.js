const movies = ["Sholay","KGF","Salaar"]
const [Sholay,KGF,Salaar] = movies
console.log(Sholay);

const movie = {
    name: "Sholay",
    director:"Saurabh",
    budget : 500000
}
const {name,director,budget} = movie
console.log(name);
console.log(...movies);


