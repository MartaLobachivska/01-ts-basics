interface Product {
  id: number;
  name: string;
  price: number;
}

const usernames: string[] = ["user1", "user2"];
const ratings: number[] = [4, 5];

const products: Product[] = [
  { id: 1, name: "Product 1", price: 99.99 },
  { id: 2, name: "Product 2", price: 149.99 },
];

console.log(usernames, ratings, products);
