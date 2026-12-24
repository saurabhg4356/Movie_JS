function movie(name, ticketprice, availability){
    return new Promise((resolve,reject)=>{
        if(name, ticketprice, availability){
            resolve("Fecthing the moview details")
        }
        else{
            reject("not fecth")
        }
    })
}
movie("saurabh",2000,true).then((result)=>{
    console.log(result);
    
}).catch((err)=>{
    console.log(err);
    
})
movie().then((result)=>{
    console.log(result);
    
}).catch((err)=>{
    console.log(err);
    
})