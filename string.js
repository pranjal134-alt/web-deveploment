// // // // // const names = ["gangan", "ishan", 'yogesh'];
// // // // // console.log(names.map(name => name.toUpperCase()));
// // // // const products = [
// // // //     { id: 1, name: "Laptop" },
// // // //     { id: 2, name: "phone" },
// // // //     { id: 3, name: "tablet" }
// // // // ];
// // // // const q2arr = products.map(product => product.name);
// // // // console.log(q2arr);
// // // // const words = ["apple", "banana", "cat", "elephant", "dog"];

// // // // const q3arr = words.filter(word => word.length > 3);

// // // // console.log(q3arr);
// // // // const user = [
// // // //     { name: "A", age: 16 },
// // // //     { name: "B", age: 22 },
// // // //     { name: "C", age: 19 }
// // // // ];
// // // // const q4arr = user.filter(user => user.age >= 18);
// // // // console.log(q4arr);
// // // const words = ["hello", "world", "javascript"]
// // // const rt = words.map(words => words.length);
// // // console.log(rt);
// // // const q5demo = words.reduce((join, word) => join += word);
// // // console.log(q5demo);
// // // const nums = [1, 2, 3, 4, 5, 6, 7, 8];
// // // const ed = nums.filter(nums => nums % 2 == 0);
// // // const sd = ed.map(ed => ed * ed);
// // // console.log(sd);
// // // const employees = [{ name: "a", salary: 30000 }, { name: "b", salary: 40000 }, { name: "c", salary: 50000 }]
// // // const totalSalary = employees.reduce((sum, employee) => sum += employee.salary, 0);
// // // console.log(totalSalary);
// // // const students = [
// // //     { name: "Alice", marks: 35 },
// // //     { name: "B", marks: 75 },
// // //     { name: "C", marks: 45 }
// // // ];
// // // const df = students.filter(students => students.marks >= 40);
// // // console.log(df.map(student => student.name));
// // // const marks = [80, 90, 70, 60, 50];
// // // const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
// // // console.log(average);
// // // const q2=fruits.reduce((occ,fruit)=>{
// // //     occ[fruit] = (occ[fruit] || 0) + 1;
// // //     return occ;
// // // }, {});
// // // console.log(q2);
// // // top performing students
// // const students = [
// //     { name: "utkarsh", marks: [80, 90, 85] },
// //     { name: "youta", marks: [95, 92, 98] },
// //     { name: "navneet", marks: [60, 70, 65] }
// // ];

// // //task
// // //calculate avg marks
// // //keep avg >= 85
// // //return avg sorted by avg descending

// // const avg = students
// //     .map(student => {
// //         const sum = student.marks.reduce((a, b) => a + b, 0);
// //         const average = sum / student.marks.length;
// //         return { name: student.name, average };
// //     })
// //     .filter(student => student.average >= 85)
// //     .sort((a, b) => b.average - a.average);

// // console.log(avg);
// // const products = [
// //     { name: "laptop", category: "electronics" },
// //     { name: "phone", category: "electronics" },
// //     { name: "shirt", category: "clothing" }
// // ];

// // const t = Object.groupBy(products, product => product.category);

// // console.log(t);
// function downloadFile(url, callback) {
//     console.log("Starting download...");
//     setTimeout(() => { console.log("Download completed"); callback(); }, 2000);
// }
// downloadFile("file.pdf", () => { console.log("Opening file..."); })
// function startDownload(callback) {
//     console.log("Download Started...");

//     setTimeout(() => {
//         callback();
//     }, 3000);
// }

// function downloading(callback) {
//     console.log("Downloading...");

//     setTimeout(() => {
//         callback();
//     }, 2000);
// }

// function downloadComplete() {
//     console.log("Download Completed!");
// }

// // Function calls using callbacks
// startDownload(function () {
//     downloading(function () {
//         downloadComplete();
//     });
// });
// class Animal {
//     eat() {
//         console.log("Animal is eating");
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log("Dog is barking");
//     }
// }

// const d = new Dog();
// d.eat();
// d.bark();
// const Father = {
//     father() {
//         console.log("Father's property");
//     }
// };

// const Mother = {
//     mother() {
//         console.log("Mother's property");
//     }
// };

// class Child { }

// Object.assign(Child.prototype, Father, Mother);

// const c = new Child();
// c.father();
// c.mother();
// class Grandfather {
//     property() {
//         console.log("Grandfather's property");
//     }
// }

// class Father extends Grandfather {
//     business() {
//         console.log("Father's business");
//     }
// }

// class Son extends Father {
//     study() {
//         console.log("Son is studying");
//     }
// }

// const s = new Son();
// s.property();
// s.business();
// s.study();
// class Grandfather {
//     property() {
//         console.log("Grandfather's property");
//     }
// }

// class Father extends Grandfather {
//     business() {
//         console.log("Father's business");
//     }
// }

// class Son extends Father {
//     study() {
//         console.log("Son is studying");
//     }
// }


// const s = new Son();
// s.property();
// s.business();
// s.study();
// class Animal {
//     eat() {
//         console.log("Animal is eating");
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log("Dog is barking");
//     }
// }

// class Cat extends Animal {
//     meow() {
//         console.log("Cat is meowing");
//     }
// }

// const dog = new Dog();
// dog.eat();
// dog.bark();

// const cat = new Cat();
// cat.eat();
// cat.meow();
