async function GetData() {
  const response = await fetch("./rockbands.json");
  rockData = await response.json();
  loadData(rockData);
}

function loadData(Data) {
  let Brands = Object.keys(Data);

  let selectContainer =  document.querySelector('#SelectBrand');
  
  Brands.forEach((brand) => {
      let option = document.createElement("option");
      option.innerHTML +=     `  <option value="${brand}">${brand}</option>   `
      selectContainer.append(option);
    });
    
    //   let selectTwo = document.createElement("select");
    
    let Actorss =  document.querySelector('#Actors');
    
  selectContainer.addEventListener("change", function () {
    if (selectContainer.value == "") {
      selectTwo.style.display = "none";}
    // } else Actorss.style.display = "block";

    let SelectOptions = document.getElementById("SelectBrand").selectedIndex;
    let SelectOptionsVal =
      document.getElementById("SelectBrand").options[SelectOptions].value;
    const Actors = Data[SelectOptionsVal];

    Actorss.innerHTML = "";
    Actors.forEach((BrandACtors) => {
      const optionActo = document.createElement("option");

      optionActo.innerHTML +=     `  <option value="${ BrandACtors.value}">${ BrandACtors.name}</option>   `

    //   optionActo.textContent = BrandACtors.name;

    //   Actorss.appendChild(optionActo);

      console.log(BrandACtors);
    });
  });
//   document.body.append(select);
//   document.body.append(Actorss);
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
