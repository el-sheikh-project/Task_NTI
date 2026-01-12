let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  hello.innerHTML = `


  <img src='${gender == 'male' ? '1.jpeg' :'1.jpeg' }'>
  
  
  `;
}