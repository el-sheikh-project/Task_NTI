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
            optionActo.innerHTML += `  <option value="${BrandACtors.value}" id='op'>${BrandACtors.name}</option>   `;
            Actorss.appendChild(optionActo);

      
            
        });

        console.log(document.querySelector('#op'));
    });
Actorss.addEventListener("change", function () {



    
})
}
