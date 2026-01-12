async function GetData() {
  const response = await fetch("./rockbands.json");
  rockData = await response.json();
  loadData(rockData);
}

function loadData(Data) {
  let Brands = Object.keys(Data);
  let select = document.createElement("select");
  select.id = "SelectBrand";
  let Defoption = document.createElement("option");
  Defoption.textContent = "اختار البراند";
  Defoption.value = "";
  Defoption.selected;
  select.append(Defoption);
  Brands.forEach((x) => {
    let option = document.createElement("option");
    option.innerText = x;
    option.value = x;
    select.append(option);
  });


  select.addEventListener("change" , function () {
    // let SelectOptions = document.getElementById('SelectBrand').selectIndex
// console.log(document.getElementById('SelectBrand').options[SelectOptions]);

const selectedBand = this.value;
console.log(selectedBand);
const artists = rockData[selectedBand] 
console.log(artists);
  let selectTwo = document.createElement("select");

artists.forEach(artist => {
      const option = document.createElement("option");
      option.textContent = artist.name;
      option.value = artist.name;
      // Optional: you can store more data
      // option.dataset.birth = artist.birthdate || "";
      selectTwo.appendChild(option);
    });
  
})

  document.body.append(select);
  document.body.append(selectTwo);
//   console.log(selectTwo);
//   selectTwo.id = "SelectAct";
//   let DefAoption = document.createElement("option");
//   DefAoption.textContent = "Select Actors";
//   DefAoption.value = "";

//   selectTwo.append(DefAoption);

//   document.body.append(selectTwo);

//   let optionsVal = Array.from(document.getElementById("SelectBrand").options);

//   optionsVal.forEach((c, i) => {
//     let optionActo = document.createElement("option");
//     optionActo.innerText = c;
//     optionActo.value = c;
//     if (c.value != "") {
//       console.log(c.value);
//       let Actors = Data[c.value];
//       Actors.forEach((x) => {
//         optionActo.textContent = x.name;
//         console.log(optionActo);
//       });
//     }
//     selectTwo.append(optionActo);
//   });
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
