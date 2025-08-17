// const geocode = ((address,callback)=>
// {
//    setTimeout(()=> 
//     {
//     const data={
//         latitude:25,
//         longitude:50 
//        }
//        callback(data)
//     },2000)
// })
    
// geocode('newyork',(data)=>
// {
// console.log(data)
// })


const add= ((a,b,callback)=>
{
    
    setTimeout(()=>
    {
        
     
        callback(a+b)
    },2000)

    

}
)

add(5,10,(sum)=>
{
    console.log(sum)
})