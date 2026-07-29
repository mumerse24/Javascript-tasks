//5.Task 5: Count how many times each product was sold.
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
const allitems=orders.flatMap(order=>{
    return order.items
});
console.log(allitems)
const allpquantity=allitems.reduce((zero,item)=>{
if(zero[item.name]){
zero[item.name]+=item.quantity
}
else{
    zero[item.name]=item.quantity
}
return zero;
},[]);
console.log(allpquantity)