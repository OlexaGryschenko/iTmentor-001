console.warn('This is a warning message');

// Можливість переоголошення змінної та Заміни значення

var x = 12
console.log(x - 22); // 12 
x = 45
console.log(x - 22); // 45

let y = 10
console.log(y + 5);
y = 20
console.log(y + 5);

const z = 30
z = 40 // Error: Assignment to constant variable.