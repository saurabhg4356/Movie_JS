function seats(n){
    try {
        if(n < 5){
        throw new Error("Seats falls below 5")
    }
    else{
        console.log("your Welcome");
        
    }
    } catch (error) {
        console.log(error.name+", "+error.message);
        
    }
}
seats(6)