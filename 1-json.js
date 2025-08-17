 const fs = require('fs')
// const book={
//     title:'The forty rules of love',
//     author:'Elif shafak'
//}
//converting object to json format
// const bookJson = JSON.stringify(book);
// fs.writeFileSync('1-json.json',bookJson)

//reading a json file

// const dataBuffer = fs.readFileSync('1-json.json')
// const dataJSON = dataBuffer.toString()
// const data = JSON.parse(dataJSON)

// console.log(data.title)
const buffer = fs.readFileSync('1-json.json')
const json = buffer.toString()
const parse = JSON.parse(json)
parse.name = "AJAS"
parse.age = 28
console.log(parse)
const Jsonnew = JSON.stringify(parse)
fs.writeFileSync('1-json.json',Jsonnew)