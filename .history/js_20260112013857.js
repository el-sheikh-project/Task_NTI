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

let x = document.querySelectorAll(".form-group  input[id]");
let [FullName, age] = x;
let Gender = document.querySelectorAll(".form-group .gender-option input");
let select = document.querySelector("#favoriteColor");
let gender;

person = JSON.parse(localStorage.getItem("person"));

if (person && person.FullName) {
  document.querySelector("#login").innerHTML = `
<h1>Welcom Back!</h1>
<div class="form-group">
    <label for="name"> Enter Your Name</label>
    <input type="text" id="name" value='${person.FullName}' placeholder="Name....." />
  </div>

   <div class="form-Btn" >
    <button id="login" >Login</button>
</div>


`

document.querySelector("#login").addEventListener("click", HandelLogin);

;

  // window.location.href = "./Hello.html";
}else {
  document.querySelector("#login").innerHTML = `
  <div class="form-group">
    <label for="name"> Enter Your Name</label>
    <input type="text" id="name" placeholder="Name....." />
  </div>

  <div class="form-group">
    <label for="age">Age</label>
    <input type="number" id="age"  placeholder="AGe..." />
  </div>

  <div class="form-group">
    <label>Gender</label>
    <div class="gender-selection">
      <label class="gender-option">
        <input type="radio" name="gender" value="female" />
        <img src="1.jpeg" alt="Female" />
        <div>Female</div>
      </label>

      <label class="gender-option">
        <input type="radio" name="gender"  value="male" />
        <img src="2.jpeg" alt="Male" />
        <div>Male</div>
      </label>
    </div>
  </div>

  <div class="form-group">
    <label for="favoriteColor"> Best Color</label>
    <select id="favoriteColor">
      <option value="">Choise color</option>
      <option value="red">red</option>
      <option value="green">green</option>
      <option value="blue">blue</option>
      <option value="yellow">yellow</option>
    </select>
  </div>
  <div class="form-Btn" >
    <button id="submit">Submit</button>
</div>


`;
document.querySelector("#submit").addEventListener("click", HandelSubmit);


}

function HandelLogin(e) {
  e.preventDefault();
  let person = JSON.parse(localStorage.getItem("person"));
console.log(person);
  if (FullName.value === "" && person.name) {
    alert("Please Enter Void Name");
    return;
  }

  if (person) {
    person.cont = (person.cont || 0) + 1;
    localStorage.setItem("person", JSON.stringify(person));
  }

  window.location.href = "./Hello.html";
}
function HandelSubmit(e) {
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

