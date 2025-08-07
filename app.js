const express = require('express');
const fs = require('fs').promises;


const app= express();
const PORT=3000;

app.get("/", async(req,res) => {

    try{
        //"Example.txt"  file 
        const data = await fs.readFile("Example.txt", "utf-8");
        res.send(data);

    } catch(error){
        console.error('error reading file:', error);
        res.status(500).send("internal server error");

    }
});

app.listen(PORT,  () => {
    console.log(`server running at http://localhost:${PORT}`);

}
);
