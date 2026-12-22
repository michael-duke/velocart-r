import products from "../../src/data/product.json" with { type: "json" };

export default async function getProducts() {
  console.log("Load velocart products via Netlify Function");
  return Response.json(products);
}
