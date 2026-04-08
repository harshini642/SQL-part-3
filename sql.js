var sqlite3=require('sqlite3')

const db=new sqlite3.Database("harshini.db",(err)=>{
    if(err){
        console.error(err.message)
    }
    else{
        console.log("Databse connected ")
    }
})

// db.run(`CREATE TABLE user(id INTEGER,name TEXT,age INTEGER)`);

// db.run(`INSERT INTO user (id,name,age) VALUES(?,?,?)`,[1,"Muzammil",26],(err)=>{
//       if(err){
//         console.error(err.message)
//     }
//     else{
//         console.log("Inserted Data");
//     }
// })

// const data=[[2,"Bert",86],[3,"Bob",48],[4,"Spike",64]]
// data.forEach(element=>{
//     db.run(`insert into user(id,name,age) values(?,?,?)`,element)
// })

db.all(`select * from user`,[],(err,rows)=>{
    if(err){
        console.error(err.message)
    }
    else{
        console.log(rows);
    }
})

db.all(`select * from user where id=2`,[],(err,rows)=>{
    if(err){
        console.error(err.message)
    }
    else{
        console.log(rows);
    }
})

db.run(`UPDATE user SET name=? WHERE id=?`,["Lamp",2],(err)=>{
      if(err){
        console.error(err.message)
    }
    else{
        console.log("Updated");
    }
})

db.run(`DELETE from user WHERE id=?`,[4],(err)=>{
      if(err){
        console.error(err.message)
    }
    else{
        console.log("Deleted");
    }
})