async function GetData() {
  const response = await fetch("./rockbands.json");
  rockData = await response.json();
  loadData(rockData);
}

function loadData(Data) {
  let Brands = Object.keys(Data);
//   let select = document.createElement("select");
//   select.id = "SelectBrand";
  let Defoption = document.createElement("option");
  let select =  document.querySelector('#SelectBrand').
//   Defoption.textContent = "اختار البراند";
//   Defoption.value = "";
//   select.append(Defoption);
  Brands.forEach((brand) => {
    let option = document.createElement("option");
    option.innerHTML +=     `  <option value="${brand}">${brand}</option>   `
    option.innerText = brand;
    option.value = brand;
    document.querySelector('#SelectBrand').append(option);
  });

  let selectTwo = document.createElement("select");
  selectTwo.style.display = "none";

   document.querySelector('#SelectBrand').addEventListener("change", function () {
    if (select.value == "") {
      selectTwo.style.display = "none";
    } else selectTwo.style.display = "block";

    let SelectOptions = document.getElementById("SelectBrand").selectedIndex;
    let SelectOptionsVal =
      document.getElementById("SelectBrand").options[SelectOptions].value;
    const Actors = Data[SelectOptionsVal];

    selectTwo.innerHTML = "";
    Actors.forEach((BrandACtors) => {
      const optionActo = document.createElement("option");
      optionActo.textContent = BrandACtors.name;

      selectTwo.appendChild(optionActo);

      console.log(BrandACtors);
    });
  });
//   document.body.append(select);
  document.body.append(selectTwo);
}
GetData();
//  loadData()
// console.log(data);

//  semantic elements

// Box Model
// setTimeout
// setInterval

// const obj = {
//   name: 'Test',
//   reg: function() { console.log(this.name); },
//   arrow: () => console.log(this.name)
// };
// obj.reg(); obj.arrow();

// Function Declarations vs Expressions
// greet(); // ?
// function greet() { console.log('Hi'); }
// const sayHi = function() { console.log('Hello'); };
// // sayHi(); // ?

// const a = {}; const b = {}; console.log(a === b);

// const a = {};
// const b = a;  // b
// console.log(a === b); // true

// في حال مدي لp لون في جلوبل
// وبعد كدا خصصت انهي كود هيطبق
// #id .class p { color: red; }
// body p.warning { color: blue !important; }
