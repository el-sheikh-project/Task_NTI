

let personStor = localStorage.getItem('person');
if (personStor) {
  let person = JSON.parse(personStor);
  let hello = document.querySelector('.hello');
  
ShowData()
}
function ShowData() {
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
ShowData()

   
}