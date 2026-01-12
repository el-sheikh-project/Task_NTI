// (async function GetData() {
//   const response = await fetch("./rockbands.json");
//   rockData = await response.json();
//   loadData(rockData);
// })();

// function loadData(Data) {
//   let Brands = Object.keys(Data);

//   let selectContainer = document.querySelector("#SelectBrand");

//   Brands.forEach((brand) => {
//     selectContainer.innerHTML += `  <option value="${brand}">${brand}</option>   `;
//   });
//   let Actorss = document.querySelector("#Actors");

//   selectContainer.addEventListener("change", function () {
//     if (selectContainer.value != "") {
//      Actorss.parentElement.style.display = 'inline'
//     }
//     let SelectOptions = document.getElementById("SelectBrand").selectedIndex;
//     let SelectOptionsVal =
//       document.getElementById("SelectBrand").options[SelectOptions].value;
//     const Actors = Data[SelectOptionsVal];

//     Actorss.innerHTML = "";
//     Actors.forEach((BrandACtors) => {
//       Actorss.innerHTML += `  <option value="${BrandACtors.value}">${BrandACtors.name}</option>   `;
//     });
//   });
//   Actorss.addEventListener("change", function (e) {
//     window.open(e.target.value);
//   });
// }

document.querySelector('#submit').addEventListener('click' , function () {
  


})

document.querySelector('#submit').addEventListener('click' , function () {
  

  
})

let x =  document.querySelectorAll('.form-group  input[id]')
let [r,f]  = x
console.log(r.value );

function getFormData() {

}

getFormData() 