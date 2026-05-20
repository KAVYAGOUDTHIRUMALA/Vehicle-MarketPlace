/* ================= REGISTER ================= */

function register(){

const user = {

  name:document.getElementById("name").value,

  email:document.getElementById("email").value,

  password:document.getElementById("password").value

};

localStorage.setItem("user",
JSON.stringify(user));

alert("Registration Successful");

window.location.href = "login.html";

}

/* ================= LOGIN ================= */

function login(){

const email =
document.getElementById("loginEmail").value;

const password =
document.getElementById("loginPassword").value;

const storedUser =
JSON.parse(localStorage.getItem("user"));

if(
storedUser &&
email === storedUser.email &&
password === storedUser.password
){

alert("Login Successful");

window.location.href = "role.html";

}
else{

alert("Invalid Credentials");

}

}
/* ================= SAMPLE VEHICLES ================= */

if(!localStorage.getItem("vehicles")){

const sampleVehicles = [

{
title:"Hyundai Creta",
brand:"Hyundai",
model:"SX",
year:"2022",
fuel:"Petrol",
price:"1450000",
location:"Hyderabad",
image:"https://images.unsplash.com/photo-1549399542-7e3f8b79c341",
description:"Well maintained Hyundai Creta."
},

{
title:"Honda City",
brand:"Honda",
model:"VX",
year:"2021",
fuel:"Petrol",
price:"1200000",
location:"Bangalore",
image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
description:"Luxury sedan with excellent mileage."
},

{
title:"Mahindra Thar",
brand:"Mahindra",
model:"LX",
year:"2023",
fuel:"Diesel",
price:"1800000",
location:"Mumbai",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70",
description:"Powerful off-road SUV."
},

{
title:"BMW X5",
brand:"BMW",
model:"M Sport",
year:"2020",
fuel:"Diesel",
price:"6500000",
location:"Delhi",
image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
description:"Premium luxury SUV."
},

{
title:"Audi A6",
brand:"Audi",
model:"Premium",
year:"2021",
fuel:"Petrol",
price:"5800000",
location:"Chennai",
image:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
description:"Luxury sedan with modern features."
},

{
title:"Kia Seltos",
brand:"Kia",
model:"GT Line",
year:"2022",
fuel:"Petrol",
price:"1600000",
location:"Pune",
image:"https://images.unsplash.com/photo-1502877338535-766e1452684a",
description:"Stylish SUV with advanced technology."
}

];

localStorage.setItem(
"vehicles",
JSON.stringify(sampleVehicles)
);

}
/* ================= ADD VEHICLE ================= */

function addVehicle(){

const vehicle = {

title:
document.getElementById("title").value,

brand:
document.getElementById("brand").value,

model:
document.getElementById("model").value,

year:
document.getElementById("year").value,

fuel:
document.getElementById("fuel").value,

price:
document.getElementById("price").value,

location:
document.getElementById("location").value,

image:
document.getElementById("image").value,

description:
document.getElementById("description").value

};

let vehicles =
JSON.parse(localStorage.getItem("vehicles"))
|| [];

vehicles.push(vehicle);

localStorage.setItem(
"vehicles",
JSON.stringify(vehicles)
);

alert("Vehicle Added Successfully");

window.location.href = "index.html";

}

/* ================= LOAD VEHICLES ================= */

function loadVehicles(){

const vehicles =
JSON.parse(localStorage.getItem("vehicles"))
|| [];

const list =
document.getElementById("vehicleList");

if(!list) return;

list.innerHTML = "";

vehicles.forEach((vehicle,index)=>{

list.innerHTML += `

<div class="card">

<img src="${vehicle.image}">

<div class="card-body">

<h3>${vehicle.title}</h3>

<p>${vehicle.brand} ${vehicle.model}</p>

<p>⛽ ${vehicle.fuel}</p>

<p>📍 ${vehicle.location}</p>

<h2>₹${vehicle.price}</h2>

<button onclick="deleteVehicle(${index})">
Delete
</button>

</div>

</div>

`;

});

}

/* ================= DELETE VEHICLE ================= */

function deleteVehicle(index){

let vehicles =
JSON.parse(localStorage.getItem("vehicles"));

vehicles.splice(index,1);

localStorage.setItem(
"vehicles",
JSON.stringify(vehicles)
);

loadVehicles();

}

/* ================= SEARCH ================= */

function searchVehicles(){

const search =
document.getElementById("searchInput")
.value.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

const text =
card.innerText.toLowerCase();

if(text.includes(search)){

card.style.display = "block";

}
else{

card.style.display = "none";

}

});

}

/* AUTO LOAD */

loadVehicles();
/* BUYER */

function goBuyer(){

window.location.href = "home.html";

}

/* SELLER */

function goSeller(){

window.location.href = "addVehicle.html";

}