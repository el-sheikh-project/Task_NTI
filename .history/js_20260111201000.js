let data ;

fetch('./rockbands.json')
  .then(response => response.json())
  .then(data => {
    data  = data;
  })


  console.log(data);







async function GetData() {
  await fetch('./rockbands.json')
  .then(response => response.json())
  .then(console.log(data))


//   console.log(data);


 
}

GetData()

































//  semantic elements


// Box Model
// setTimeout 
// setInterval


// const obj = {
//   name: 'Test',
//   reg: function() { console.log(this.name); },
//   arrow: () => console.log(this.name)
// };
// obj.reg(); obj.arrow();


// Function Declarations vs Expressions
// greet(); // ?
// function greet() { console.log('Hi'); }
// const sayHi = function() { console.log('Hello'); };
// // sayHi(); // ?


// const a = {}; const b = {}; console.log(a === b); 




// const a = {}; 
// const b = a;  // b
// console.log(a === b); // true


// في حال مدي لp لون في جلوبل 
// وبعد كدا خصصت انهي كود هيطبق 
// #id .class p { color: red; }
// body p.warning { color: blue !important; }