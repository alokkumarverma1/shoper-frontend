import axios from "axios"

// add product
export  async function AddNewProduct(data ){
    const res = await axios.post("http://localhost:8080/product/addProduct" , data);
    return res;
}

// all product
export async function GetAllProducts() {
    const res = await axios.get("http://localhost:8080/product/allProducts");
    return res;
}

// update product
export async function UpdateProduct(product , image){   
    const data = new FormData();
     data.append("product", new Blob([JSON.stringify(product)], { type: "application/json" }));
     data.append("image" ,image);
    const res = await axios.post("http://localhost:8080/product/updateProduct" ,data , {headers:{"Content-Type": "application/json"}})
    return res;
}

// delete product 
export default async function DeleteProduct(id){
      const res = await axios.post("http://localhost:8080/produt/deleteProduct" , id);
      console.log(res.data)
      return res.data;
}

// update product