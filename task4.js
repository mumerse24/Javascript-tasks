//4.Task 4: Return only the orders from Lahore.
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
const citycheck=orders.filter(order=>{
return order.city==="Lahore";
})
console.log(citycheck)