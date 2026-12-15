const fs = require('fs');

fs.mkdir("./myfolder1/myFolder2/myFolder3", {recursive:true}, (err)=>{
    if(err){
        console.log(err);
        return;
    }

    console.log("Folder Created");

    fs.writeFile("hello.txt", "Hello World", (err)=>{
        if(err){
            console.log(err);
            return;
        }
        console.log("File Created");
    });

    fs.readdir("./myfolder1/myFolder2/myFolder3", (err, files)=>{
        if(err){
            console.log(err);
            return;
        }

        console.log("Directory Content", files);
    });
});
