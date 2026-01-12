(async function GetData() {
    const response = await fetch("./rockbands.json");
    rockData = await response.json();
    loadData(rockData);
})();

function loadData(Data) {
    let Brands = Object.keys(Data);

    let selectContainer = document.querySelector("#SelectBrand");

    Brands.forEach((brand) => {
        let option = document.createElement("option");
        option.innerHTML += `  <option value="${brand}">${brand}</option>   `;
        selectContainer.append(option);
    });
    let Actorss = document.querySelector("#Actors");

    selectContainer.addEventListener("change", function () {
        if (selectContainer.value == "") {
            selectTwo.style.display = "none";
        }
        let SelectOptions = document.getElementById("SelectBrand").selectedIndex;
        let SelectOptionsVal =
            document.getElementById("SelectBrand").options[SelectOptions].value;
        const Actors = Data[SelectOptionsVal];

        Actorss.innerHTML = "";
        Actors.forEach((BrandACtors) => {
            const optionActo = document.createElement("option");
            // optionActo.innerHTML = `  <option value="${BrandACtors.value}">${BrandACtors.name}</option>   `;
            optionActo.value = BrandACtors.value;          // or BrandACtors.name if same
optionActo.textContent = BrandACtors.name;
            Actorss.appendChild(optionActo);

      
            
        });

    });
Actorss.addEventListener("change", function (e) {
console.log(Actorss);
console.log(e.target.value);
     
       


})
}
