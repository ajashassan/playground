const doWorkcallback = (callback)=>{

    setTimeout(()=>{
        callback('error',undefined) 
        // callback(undefined,'results')
    },2000)
}

doWorkcallback((error,result)=>{
    if(error){
        return console.log(error)
    }
    console.log(result)

})