const movie = [40,80,90,50,100,30]

const rating = movie.filter((n)=>{
    if(n > 80 && n <= 100){
        return n
    }
})
console.log(...rating);
