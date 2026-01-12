let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(8personStor);
  let hello = document.querySelector('.hello');
  hello.innerHTML = `
    <p>Name: ${person.name}</p>
    <p>Age: ${person.age}</p>
    <p>Gender: ${person.gender}</p>
    <p>Favorite Color: ${person.b_color}</p>
  `;
}