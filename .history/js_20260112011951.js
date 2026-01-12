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



window.addEventListener("load", () => {
    let person = JSON.parse(localStorage.getItem("person"));

    // لو في بيانات شخص موجودة → نزود العداد
    if (person) {
        person.cont = (person.cont || 0) + 1;
        localStorage.setItem("person", JSON.stringify(person));
    }

    // التحقق من التوجيه لصفحة الترحيب
    if (person && person.FullName) {
        window.location.href = "./Hello.html";
    }
});

let x = document.querySelectorAll(".form-group  input[id]");
let [FullName, age] = x;
let Gender = document.querySelectorAll(".form-group .gender-option input");
let select = document.querySelector("#favoriteColor");
let gender;


  person  = JSON.parse( localStorage.getItem('person'))

if (person && person.FullName) {
    window.location.href = "./Hello.html";

}

function HandelLogin(e) {
  e.preventDefault();

  if (FullName.value === "" || age.value === "") {
    alert("Please fill all fields");
    return;
  }


  Gender.forEach((x) => {
    if (x.checked) {
      gender = x.value;
    }
  });

// cont = (JSON.parse(localStorage.getItem('person'))?.cont || 0) + 1;


let person = {
    FullName: FullName.value,
    age: age.value,
    gender: gender,
    b_color: select.value,
    cont: 1,
  };

  // set local storge

  localStorage.setItem("person", JSON.stringify(person));
window.location.href = "./Hello.html";
}

document.querySelector("#submit").addEventListener("click", HandelLogin);
