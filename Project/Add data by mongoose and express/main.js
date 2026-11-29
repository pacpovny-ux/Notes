// https://www.npmjs.com/package/mongodb
import mongoose from "mongoose";
import express from "express";
import { Todo } from "./next.js";

let conn = await mongoose.connect("mongodb://localhost:27017/todo")
const app = express()
const port = 3000
const a = ['Harry','Raunak','Ashutosh']
let r = ""
for (const element of a[Math.floor(Math.random()*3)]) {
    r +=element
}
let q = ""
const b = ['450000','540000','362000']
for (const element of b[Math.floor(Math.random()*3)]) {
    q +=element
    
}
const c = ['Python','c++','Javascript']
let w = ""
for (const element of c[Math.floor(Math.random()*3)]) {
    w +=element
}
const d = ['New york','California','Washington DC']
let t = ""
for (const element of d[Math.floor(Math.random()*3)]) {
    t +=element
}
const e = ['true','false']
let f = ""
for (const element of e[Math.floor(Math.random()*2)]) {
    f +=element
}


app.get('/', (req, res) => {
    for (let index = 0; index < 10; index++) {
        const a = ['Harry','Raunak','Ashutosh']
let r = ""
for (const element of a[Math.floor(Math.random()*3)]) {
    r +=element
}
let q = ""
const b = ['450000','540000','362000']
for (const element of b[Math.floor(Math.random()*3)]) {
    q +=element
    
}
const c = ['Python','c++','Javascript']
let w = ""
for (const element of c[Math.floor(Math.random()*3)]) {
    w +=element
}
const d = ['New york','California','Washington DC']
let t = ""
for (const element of d[Math.floor(Math.random()*3)]) {
    t +=element
}
const e = ['true','false']
let f = ""
for (const element of e[Math.floor(Math.random()*2)]) {
    f +=element
}
        const todo = new Todo({  
    name: `${r}`,
    salary: `${q}`,
    language: `${w}`,
    city: `${t}`,
    isManager: `${f}`})
    todo.save() 
        }
    res.send('Hello World!')
        
    

        
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
