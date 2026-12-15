const fs=require("fs")
//callback based method

//Create a file
fs.writeFile("notes.txt","ECE-A ",(err)=>{
    if(err){
        console.log(err);
        return
    }

            console.log("Data successfully written in the file notes.txt")
})
fs.readFile("notes.txt",(err,data)=>{
    if(err){
        console.log(err)
        return
    }
    console.log(data);

})

//update file
const updateData = "Hello ECE-A"
fs.appendFile("notes.txt",updateData,(err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("File uploaded successfully");
    
})
