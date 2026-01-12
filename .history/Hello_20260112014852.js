
// window.addEventListener("load", () => {
//     let person = JSON.parse(localStorage.getItem("person"));


//     if (person) {
//         person.cont = (person.cont || 0) + 1;
//         localStorage.setItem("person", JSON.stringify(person));
//     }


// });


let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
  hello.innerHTML = `

<div>
</div>

<div>
  <h1 id='remove' class='log'>Log Out</h1>
</div>

<div>
  <h1 id='logout' class='log'>Remov Accont Out</h1>

</div>
  
  `;
}

document.querySelector('#logout').addEventListener('click' , logOut)
document.querySelector('#remove').addEventListener('click' , remove)
function logOut() {
    localStorage.removeItem('person')
    window.location.href = './index.html'
}
function remove() {
  
    window.location.href = './index.html'
}