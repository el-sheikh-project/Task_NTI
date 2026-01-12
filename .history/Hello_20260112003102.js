let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
  hello.innerHTML = `


  <img src='${person.gender == 'male' ? '1.jpeg' :'2.jpeg' }' alt='img'/>
  
  
  `;
}

console.log(hello);