const event = {
    name:'birthday party',
    guest:['ajas','andrew','johns'],
    guestList:function(){
        this.guest.forEach((guest)=>{
            console.log(guest+" is coming for "+this.name) 
        })
    }
    
}
event.guestList()