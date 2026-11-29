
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
console.log(r);
console.log(q);
console.log(w);
console.log(t);
console.log(f);




