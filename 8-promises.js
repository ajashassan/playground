// const doWorkpromises = new Promise((resolve,reject)=>{

//         setTimeout(()=>{
//             // resolve('success')
//             reject('error')
//         },2000)
// })

// doWorkpromises.then((result)=>{
//     console.log("resolved",result)
// }).catch((error)=>{
//     console.log("rejected",error)
// })



const add=(a,b)=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        if(a===b){
            return reject("both the numbers are same")
        }
        resolve(a+b)
      },2000)  
    })
}
// normal promise multiple 
// add(1,2).then((sum)=>{
//     console.log(sum)

// add(sum,3).then((sum2)=>{
//     console.log(sum2)
// }).catch((e2)=>{
//     console.log(e2)
// })
// }).catch((e)=>{
//     console.log(e)
// })

//promise chaining
add(1,2).then((sum)=>{
    console.log(sum)
    return add(sum,2)
}).then((sum2)=>{
    console.log(sum2)
}).catch((e)=>{
    console.log(e)
})