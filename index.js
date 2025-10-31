// 1-masla
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return `Salom, mening ismim ${this.name} va yoshim ${this.age}da.`;
//   }
// }

// const person1 = new Person("Ruslan", 20);
// console.log(person1.greet());

// 2-masala
// class BankAccount {
//   constructor(balance = 0) {
//     this.balance = balance;
//   }
//   deposit(amount) {
//     if (amount > 0) {
//       this.balance += amount;
//       console.log(`${amount} so'm qo‘shildi. Joriy balans: ${this.balance} so'm`);
//     } else {
//       console.log("Xato: miqdor musbat bo‘lishi kerak!");
//     }
//   }
//   withdraw(amount) {
//     if (amount <= 0) {
//       console.log("Xato: yechmoqchi bo‘lgan summa musbat bo‘lishi kerak!");
//     } else if (amount > this.balance) {
//       console.log("Xato: balansda yetarli mablag‘ yo‘q!");
//     } else {
//       this.balance -= amount;
//       console.log(`${amount} so'm yechildi. Joriy balans: ${this.balance} so'm`);
//     }
//   }
//   getBalance() {
//     return `Sizning balansingiz: ${this.balance} so'm`;
//   }
// }
// const myAccount = new BankAccount(1000);
// myAccount.deposit(500);  
// myAccount.withdraw(300);  
// myAccount.withdraw(1500); 
// console.log(myAccount.getBalance());

// 3-masala
// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }
//   area() {
//     return this.width * this.height;
//   }
//   perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }
// const rect1 = new Rectangle(5, 10)
// console.log("Maydon:", rect1.area());     
// console.log("Perimetr:", rect1.perimeter()); 

// 4-masala
// class Student {
//   constructor(name, id, grades = []) {
//     this.name = name;
//     this.id = id;
//     this.grades = grades;
//   }
//   calculateAverage() {
//     if (this.grades.length === 0) {
//       return 0; 
//     }
//     const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
//     return sum / this.grades.length;
//   }
// }
// const student1 = new Student("Bobur", 101, [90, 85, 100, 95]);
// console.log(`Talaba: ${student1.name}`);
// console.log(`O‘rtacha baho: ${student1.calculateAverage()}`);

// 5-masala
// class Clock {
//   constructor() {
//     this.startClock();
//   }
//   startClock() {
//     setInterval(() => {
//       this.displayTime();
//     }, 1000);
//   }
//   displayTime() {
//     const now = new Date();
//     const hours = String(now.getHours()).padStart(2, "0");
//     const minutes = String(now.getMinutes()).padStart(2, "0");
//     const seconds = String(now.getSeconds()).padStart(2, "0");
//     console.log(`${hours}:${minutes}:${seconds}`);
//   }
// }
// const myClock = new Clock();

// 7-masala
// class Employee {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }
//   giveRaise(percentage) {
//     if (percentage > 0) {
//       const raiseAmount = (this.salary * percentage) / 100;
//       this.salary += raiseAmount;
//       console.log(`${this.name} maoshi ${percentage}% ga oshirildi. Yangi maosh: ${this.salary} so'm`);
//     } else {
//       console.log("Xato: foiz musbat bo‘lishi kerak!");
//     }
//   }
//   getInfo() {
//     return `${this.name} — ${this.position}, maosh: ${this.salary} so'm`;
//   }
// }
// const emp1 = new Employee("Bobur", "Dasturchi", 5000000);
// console.log(emp1.getInfo());
// emp1.giveRaise(10);
// console.log(emp1.getInfo());

// 7-masala
// class Order {
//   constructor() {
//     this.items = [];
//   }
//   addItem(item, quantity, price) {
//     if (quantity <= 0 || price <= 0) {
//       console.log("Xato: miqdor va narx musbat bo‘lishi kerak!");
//       return;
//     }

//     const existingItem = this.items.find(i => i.item === item);
//     if (existingItem) {
//       existingItem.quantity += quantity;
//     } else {
//       this.items.push({ item, quantity, price });
//     }
//     console.log(`${quantity} ta ${item} qo‘shildi.`);
//   }
//   removeItem(item) {
//     const index = this.items.findIndex(i => i.item === item);
//     if (index !== -1) {
//       this.items.splice(index, 1);
//       console.log(`${item} o‘chirildi.`);
//     } else {
//       console.log(`${item} topilmadi.`);
//     }
//   }
//   calculateTotal() {
//     const total = this.items.reduce((acc, i) => acc + i.price * i.quantity, 0);
//     return `Umumiy summa: ${total} so'm`;
//   }
//   showItems() {
//     console.log("Buyurtma ro‘yxati:", this.items);
//   }
// }
// const myOrder = new Order();
// myOrder.addItem("Non", 2, 5000);
// myOrder.addItem("Sut", 1, 8000);
// myOrder.addItem("Non", 1, 5000); 
// myOrder.showItems();
// myOrder.removeItem("Sut")
// console.log(myOrder.calculateTotal());

// 8-masala
// class Calculator {
//   add(a, b) {
//     return a + b;
//   }
//   subtract(a, b) {
//     return a - b;
//   }
//   multiply(a, b) {
//     return a * b;
//   }
//   divide(a, b) {
//     if (b === 0) {
//       return "Xato: 0 ga bo‘lish mumkin emas!";
//     }
//     return a / b;
//   }
// }
// const calc = new Calculator();
// console.log("Qo‘shish:", calc.add(10, 5));       
// console.log("Ayirish:", calc.subtract(10, 5));  
// console.log("Ko‘paytirish:", calc.multiply(10, 5)); 
// console.log("Bo‘lish:", calc.divide(10, 5));    
// console.log("Xato holat:", calc.divide(10, 0)); 

// 9-maslaa
// class Stack {
//   constructor() {
//     this.items = [];
//   }
//   push(element) {
//     this.items.push(element);
//     console.log(`${element} stekka qo‘shildi.`);
//   }
//   pop() {
//     if (this.isEmpty()) {
//       console.log("Stack bo‘sh, olib tashlash mumkin emas!");
//       return null;
//     }
//     const removed = this.items.pop();
//     console.log(`${removed} stackdan o‘chirildi.`);
//     return removed;
//   }
//   isEmpty() {
//     return this.items.length === 0;
//   }
//   show() {
//     console.log("Stack:", this.items);
//   }
// }
// const stack = new Stack();
// stack.push(10);
// stack.push(20);
// stack.push(30);
// stack.show();
// stack.pop();
// stack.show();
// console.log("Stack bo‘shmi?", stack.isEmpty());
// stack.pop();
// stack.pop();
// console.log("Stack bo‘shmi?", stack.isEmpty());

// 10-masala
// class Vehicle {
//   constructor(speed) {
//     this.speed = speed;
//   }
//   move() {
//     console.log(`Transport ${this.speed} km/soat tezlikda harakatlanmoqda.`);
//   }
// }
// class Car extends Vehicle {
//   constructor(speed, fuel) {
//     super(speed); 
//     this.fuel = fuel; 
//   }
//   refuel(amount) {
//     this.fuel += amount;
//     console.log(`Mashina ${amount} litr yoqilg‘i oldi. Joriy yoqilg‘i: ${this.fuel} litr.`);
//   }
//   showStatus() {
//     console.log(`Mashina tezligi: ${this.speed} km/soat, yoqilg‘i: ${this.fuel} litr.`);
//   }
// }
// const myCar = new Car(120, 50);
// myCar.move();         
// myCar.showStatus();  
// myCar.refuel(20);   
