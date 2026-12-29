import axios from "axios"

// add product
export  async function AddNewProduct(data ){
    const res = await axios.post("http://localhost:8080/product/addProduct" , data);
    return res;
}

// all procut 
export async function GetAllProducts() {
    const res = await axios.get("http://localhost:8080/product/allProducts");
    return res;
}

// delete product 

// update product