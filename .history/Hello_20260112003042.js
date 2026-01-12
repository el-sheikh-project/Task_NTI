let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  document.writeln(person.gender)
  hello.innerHTML = `


  <img src='${person.gender == 'male' ? '1.jpeg' :'2.jpeg' }' alt='img'/>
  <h1>Welcome${person.name} You Viset This Site ${person.cont} time</h1>
  
  
  `;
}

console.log(hello);