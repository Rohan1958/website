let cart=[]
let total=0

function showPage(page){

document.querySelectorAll(".section").forEach(sec=>{
sec.classList.remove("active")
})

document.getElementById(page).classList.add("active")

}

function loginUser(){

let user=document.getElementById("username").value
let pass=document.getElementById("password").value

if(user!=="" && pass!==""){

showPage("home")

}else{

alert("Please enter username and password")

}

}

function addToCart(name,price){

cart.push({name,price})
total+=price

updateCart()

}

function updateCart(){

let list=document.getElementById("cart-items")

list.innerHTML=""

cart.forEach(item=>{

let li=document.createElement("li")
li.innerText=item.name+" - ₹"+item.price

list.appendChild(li)

})

document.getElementById("total").innerText=total
document.getElementById("cart-count").innerText=cart.length

}