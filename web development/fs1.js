import fs from "fs/promises"
//  const fs  = require("fs")
let a = await fs.appendFile("Raunak.txt", "raunak hu mai", () =>{
    console.log("done");
    
})
let b = await fs.readFile("Raunak.txt",(error, data
) =>{
    console.log("done");
    //writefile
    //append

})
// const obj = {
//     a:1,
//     b:2
// }
module.exports = {
    a:1
}
export default obj;
console.log(b.toString());
