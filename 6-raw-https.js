const https = require('https');
const url = 'https://api.weatherstack.com/current?access_key=558a50498af2158219b1cc1e015c7bc7&query=40,-75'

const request=https.request(url,(response)=>
{
    let data=''

    response.on('data',(chunk)=>{
        data=data+chunk.toString()
    })

    response.on('end',()=>{
        const body =JSON.parse(data)
        console.log(body)
    })
})

request.on('error',(error)=>{
    console.log('error',error)
})
request.end()