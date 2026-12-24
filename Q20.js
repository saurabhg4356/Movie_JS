const mysql = require('mysql2')

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"saurabh4245",
    database:"JS"
})

db.connect((err)=>{
    if(err){
        console.log(err);
        
    }
    else{
        console.log("connected successfully");
        
    }
})

function insertMovie(title,budget,genre){
    const sql = "insert into Movie(title,budget,genre) values(?,?,?)";
    db.query(sql,[title,budget,genre],(err)=>{
        if(err){
            throw err
        }
        else{
            console.log("data inserted successfully");
        }
    })
}
insertMovie("Sholay",2900,"90s")
insertMovie("KGF",200,"20s")

function updateMovie(id,name){
    const sql = "update Movie set title=? where id=?";
    db.query(sql,[name,id],(err)=>{
        if(err){
            throw err
        }
        else{
            console.log("Movie Updated");
            
        }
    })
}
updateMovie(2,"Salaar")
function deleteMovie(id){
    const sql = "delete from Movie where id = ?";
    db.query(sql,[id],(err)=>{
        if(err){
            throw err
        }
        else{
            console.log("Movie delted");
            
        }
    })
}
deleteMovie(2)

function SerachMovie(id){
    const sql = "select * from Movie where id = ?"
    db.query(sql,[id],(err,result)=>{
        if(err){
            throw err
        }
        else{
            console.log(result);
            
        }
    })
}
SerachMovie(2)
function showMovie(){
    const sql = "select * from Movie"
    db.query(sql,(err,result)=>{
        if(err){
            throw err
        }
        else{
            console.log(result);
            
        }
    })
}

showMovie()