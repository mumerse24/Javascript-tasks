const orders = [
  {
    id: 1,
    customer: "Ali",
    city: "Lahore",
    items: [
      { name: "Laptop", price: 1000, quantity: 1 },
      { name: "Mouse", price: 20, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Ahmed",
    city: "Karachi",
    items: [
      { name: "Keyboard", price: 50, quantity: 1 },
      { name: "Mouse", price: 20, quantity: 1 }
    ]
  },
  {
    id: 3,
    customer: "Sara",
    city: "Lahore",
    items: [
      { name: "Laptop", price: 1000, quantity: 2 },
      { name: "Headphones", price: 150, quantity: 1 }
    ]
  }
];
const totalAnswer=orders.map(({city,customer,items})=>{
    const newTital=items.reduce((checktotal,item)=>{
        return checktotal+(item.price*item.quantity);
    },0);
    return {
        city,
        customer,
        newTital
    }
});
//console.log(totalAnswer)
const lahoresales=totalAnswer
.filter(order=>{
  return  order.city==="Lahore"
})
.reduce((sum,order)=>
sum+order.newTital,0
)
//Karachi sales
const Karachisales=totalAnswer
.filter(order=>{
    return order.city==="Karachi"
})
.reduce((sum,order)=>
sum+order.newTital,0
)
const overalllist=[
    {cityname:"Lahore",overallsales:lahoresales},
    {cityname:"Karachi",overallsales:Karachisales},
];
overalllist.sort((a,b)=>{
return b.overallsales-a.overallsales
});
console.log(overalllist[0])