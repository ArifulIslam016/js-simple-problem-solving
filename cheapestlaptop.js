const laptops = [
  { brand: "Asus", price: 59000, processor: "intel" },
  { brand: "hp", price: 50000, processor: "intel" },
  { brand: "dell", price: 40000, processor: "ryzen" },
  { brand: "aser", price: 31000, processor: "intel" },
];
function chipeast(arr) {
  let cheap = laptops[0];
  for (laptop of arr) {
    if (cheap.price > laptop.price) {
      cheap = laptop;
    }
  }  
  console.log(cheap); 
}
const cheapone = chipeast(laptops);
