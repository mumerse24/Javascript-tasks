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
const priceadjust=orders.flatMap(orders=>{
   return orders.items
});
priceadjust.sort((a,b)=>{
 return b.price-a.price
});
const fullexpense=priceadjust[0]
console.log(fullexpense)