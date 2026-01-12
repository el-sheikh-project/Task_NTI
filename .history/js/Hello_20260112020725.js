

let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
    hello.innerHTML = `

<div>

  <img src='${person.gender != 'male' ? './img/1.jpeg' :'./img/2.jpeg' }' alt='img'/>
  <h1>Welcome <spam style='color:${person.b_color};'>${person.FullName}</spam> You Viset This Site <spam style='color:${person.b_color};'>${person.cont}</spam> time</h1>
  

</div>

<div>
  <h1 id='remove' class='log'>Log Out</h1>
</div>

<div>
  <h1 id='logout' class='log'>Remov Accont Out</h1>

</div>
<div>
  <h1 id='rcount' class='log'>Rest count </h1>

</div>
  
  `;

}
function ShowData() {
    hello.innerHTML = `

<div>

  <img src='${person.gender != 'male' ? './img/1.jpeg' :'./img/2.jpeg' }' alt='img'/>
  <h1>Welcome <spam style='color:${person.b_color};'>${person.FullName}</spam> You Viset This Site <spam style='color:${person.b_color};'>${person.cont}</spam> time</h1>
  

</div>

<div>
  <h1 id='remove' class='log'>Log Out</h1>
</div>

<div>
  <h1 id='logout' class='log'>Remov Accont Out</h1>

</div>
<div>
  <h1 id='rcount' class='log'>Rest count </h1>

</div>
  
  `;
}
document.querySelector('#logout').addEventListener('click' , logOut)
document.querySelector('#remove').addEventListener('click' , remove)
document.querySelector('#rcount').addEventListener('click' , rcount)
function logOut() {
    localStorage.removeItem('person')
    window.location.href = './index.html'
}
function remove() {
  
    window.location.href = './index.html'
}
function rcount() {
   let person = JSON.parse(personStor);
  person.cont = 0
  localStorage.setItem('person' , JSON.stringify(person))
   hello.innerHTML = `

<div>

  <img src='${person.gender != 'male' ? './img/1.jpeg' :'./img/2.jpeg' }' alt='img'/>
  <h1>Welcome <spam style='color:${person.b_color};'>${person.FullName}</spam> You Viset This Site <spam style='color:${person.b_color};'>${person.cont}</spam> time</h1>
  

</div>

<div>
  <h1 id='remove' class='log'>Log Out</h1>
</div>

<div>
  <h1 id='logout' class='log'>Remov Accont Out</h1>

</div>
<div>
  <h1 id='rcount' class='log'>Rest count </h1>

</div>
  
  `;
   
}