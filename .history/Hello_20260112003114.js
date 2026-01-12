let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
  hello.innerHTML = `


  <img src='${person.gender == 'male' ? '1.jpeg' :'2.jpeg' }' alt='img'/>
  <h1>Welcome-You Viset This Site ${person.cont} time</h1>
  <h1>Welcome <spam></spam> You Viset This Site ${person.cont} time</h1>
  
  
  `;
}

console.log(hello);