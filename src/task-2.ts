interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const product: Product = {
  id: 1,
  name: "Product name",
  price: 99.99,
  description: "Product description",
};

console.log(product);
