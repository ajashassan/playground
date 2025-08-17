const name = 'andrew'
const userAge = 27

const user={
    name,
    age:userAge,
    location : 'philadelphia'

}

console.log(user)

const product={
    label:"red notebook",
    // price:undefined,
    stock:200,
    saleprice:undefined,
    rating:9

}

// const {label:productlabel,price,rating=10}=product
// console.log(rating)


const transaction=(type,myproduct)=>
{
    const {price=20}=myproduct
    
console.log(type,myproduct)
}

transaction('order',product)