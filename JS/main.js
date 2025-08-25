
var productName = document.getElementById("ProductName");
var productPrice = document.getElementById("ProductPrice");
var productCateogry = document.getElementById("ProductCateogry");
var productDescription = document.getElementById("productDescription");
var productImage = document.getElementById("productImage");
var productSearch = document.getElementById("searchInput");
 var productList = [];

if(localStorage.getItem("Products") != null){
 productList = JSON.parse(localStorage.getItem("Products"));
 console.log(productList);
 displayProduct();
    
}
 function addProduct(){

    if(validateName() == true)
    {
    var product = {
        name : productName.value,
        price : productPrice.value,
        cateogry : productCateogry.value,
        description : productDescription.value,
        image : `imgs/${productImage.files[0] ? productImage.files[0].name : "default.jpg"}`
        // image : `imgs/${productImage.files?.length ? productImage.files[0].name : "iPhone-front-and-back-cameras.jpg"}`

    };
}
    productList.push(product);
    localStorage.setItem("Products",JSON.stringify(productList));
    displayProduct();
    clearForm();
    console.log(productList);
 };
 function clearForm(){
    productName.value = "";
    productPrice.value = "";
    productCateogry.value = "";
    productDescription.value = "";
    productName.classList.remove("is-valid");
    productPrice.classList.remove("is-valid");
    productCateogry.classList.remove("is-valid");
    productDescription.classList.remove("is-valid");


    productImage.value = "";
 
 };
 function displayProduct(){
    var box ='';
    for(var i=0;i<productList.length;i++)
    {
        box += `
          <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="">
                        <div class="p-2">
                            <span class="badge text-bg-info text-white">Index : ${i}</span>
                            <h3>Product Name : ${productList[i].name} </h3>
                            <p>Product Price : ${productList[i].price} </p>
                            <p>Product Cateogry : ${productList[i].cateogry} </p>
                            <p>Product Description : ${productList[i].description} </p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-3 ">
                            <button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
        `
    }
    document.getElementById("rowData").innerHTML = box;
 }

 function deleteProduct(index){
    productList.splice(index,1);
    displayProduct();
    localStorage.setItem("Products",JSON.stringify(productList));

 };

function searchProduct() {
     var box = '';
    
    for(var i=0 ; i<productList.length ; i++){
        if(productList[i].name.toLowerCase().includes( productSearch.value.toLowerCase()))
        {
             box += `
          <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="pic">
                        <div class="p-2">
                            <span class="badge text-bg-info text-white">Index : ${i}</span>
                            <h3>Product Name : ${productList[i].name} </h3>
                            <p>Product Price : ${productList[i].price} </p>
                            <p>Product Cateogry : ${productList[i].cateogry} </p>
                            <p>Product Description : ${productList[i].description} </p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-3 ">
                            <button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
        `
        }
    }
    document.getElementById("rowData").innerHTML = box;
};
function validateName(){
    var regex = /^[A-Z][a-z]{3,20}$/;
    var alertmsg = document.getElementById("alertMsg");

    if(regex.test(productName.value)){
        productName.classList.add("is-valid");
        productName.classList.remove("is-invalid");
        alertmsg.classList.add("d-none");
        return true;
     }
    else{
        productName.classList.add("is-invalid");
        productName.classList.remove("is-valid");
        // Swal.fire("ya lahoooyyy!");

        alertmsg.classList.remove("d-none");
        return false;
    }
};
function validatePrice(){
    var regex = /^[0-9]{4,5}$/;
    var priceMsg = document.getElementById("pricemsg");
    if(regex.test(productPrice.value)){
        productPrice.classList.add("is-valid");
        productPrice.classList.remove("is-invalid");
        priceMsg.classList.add("d-none");
        return true;
     }
    else{
        productPrice.classList.add("is-invalid");
        productPrice.classList.remove("is-valid");
        priceMsg.classList.remove("d-none");
        return false;
    }
};
function validateCategory(){
    var regex = /^[A-Z][a-z]{3,10}$/;
    var categoryMsg = document.getElementById("categorymsg");

    if(regex.test(productCateogry.value)){
        productCateogry.classList.add("is-valid");
        productCateogry.classList.remove("is-invalid");
        categoryMsg.classList.add("d-none");
        return true;
     }
    else{
        productCateogry.classList.add("is-invalid");
        productCateogry.classList.remove("is-valid");
        categoryMsg.classList.remove("d-none");
        return false;
    }
};
function validateDescription(){
    var regex = /^[a-z]{3,20}$/;
    var descriptionMsg = document.getElementById("desmsg");


    if(regex.test(productDescription.value)){
        productDescription.classList.add("is-valid");
        productDescription.classList.remove("is-invalid");
        descriptionMsg.classList.add("d-none");
        return true;
     }
    else{
        productDescription.classList.add("is-invalid");
        productDescription.classList.remove("is-valid");
        // Swal.fire("ya lahoooyyy!");

        descriptionMsg.classList.remove("d-none");
        return false;
    }
}
 /*
Local Storage & Session Storage Methods
1-localStorage.setItem("key","value");
localStorage.setItem("userName","AlRashedy");
==============================================
2- localStorage.getItem("key");
var x = localStorage.getItem("userName");
console.log(x);
==============================================
3- localStorage.removeItem("key");
localStorage.removeItem("userName");
==============================================
4- localStorage.clear(); 
==============================================
5- var x =localStorage.length;

 */
//================================//
//String Methods
/* 

1- text.toupperCase();
2- text.toLowerCase();
3- text.trimEnd(); ==> trimStart(); trim();
4- text.split(" ");
5- text.replace("a","-");
6-text.replaceAll("a","-");
7- text.includes("a");
text.charAt(0);
*/
