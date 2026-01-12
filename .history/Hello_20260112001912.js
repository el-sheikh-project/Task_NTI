// جلب البيانات من localStorage
let personData = localStorage.getItem('person');
if (personData) {
  let person = JSON.parse(personData);
  let hello = document.querySelector('.hello');
  hello.innerHTML = `
    <p>Name: ${person.name}</p>
    <p>Age: ${person.age}</p>
    <p>Gender: ${person.gender}</p>
    <p>Favorite Color: ${person.b_color}</p>
  `;
}