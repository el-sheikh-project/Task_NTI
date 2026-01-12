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
            BrandACtors.innerHTML = `  <option value="${BrandACtors.value}">${BrandACtors.name}</option>   `;
            Actorss.appendChild(optionActo);
            
            //             optionActo.value = BrandACtors.value;    
            // optionActo.textContent = BrandACtors.name;
      
            
        });

    });
Actorss.addEventListener("change", function (e) {
console.log(Actorss);
console.log(e.target.value);
     
       


})
}
