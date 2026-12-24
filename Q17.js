const movielist = [200,400,300,100,230]

const totalCollection = movielist.reduce((total,movie)=>{
    return total + movie
})
console.log(totalCollection);
