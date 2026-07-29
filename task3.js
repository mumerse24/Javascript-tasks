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
const totalAnswer=orders.map(({id,customer,items})=>{
    const newTital=items.reduce((checktotal,item)=>{
        return checktotal+(item.price*item.quantity);
    },0);
    return {
        id,
        customer,
        newTital
    }
});
// console.log(totalAnswer)
totalAnswer.sort((umer1,usman2)=>{
return usman2.newTital-umer1.newTital
});
const highest=totalAnswer
// console.log("so this is Your expensive customer",highest[0])
const grandsales=totalAnswer.reduce((zero,ite)=>{
return zero+(ite.newTital)
},0);
console.log(grandsales)