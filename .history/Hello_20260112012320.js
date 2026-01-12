
// window.addEventListener("load", () => {
//     let person = JSON.parse(localStorage.getItem("person"));


//     if (person) {
//         person.cont = (person.cont || 0) + 1;
//         localStorage.setItem("person", JSON.stringify(person));
//     }


//     if (person && person.FullName) {
//         window.location.href = "./Hello.html";
//     }
// });


let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
  hello.innerHTML = `


  <img src='${person.gender != 'male' ? '1.jpeg' :'2.jpeg' }' alt='img'/>
  <h1>Welcome <spam style='color:${person.b_color};'>${person.FullName}</spam> You Viset This Site <spam style='color:${person.b_color};'>${person.cont}</spam> time</h1>
  
  
  `;
}

