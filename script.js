// 1
// const name = "Sara"
// let score = 10
// score = 15
// console.log(name, score)
// 2
// const name = "Ali"
// const age = 21
// console.log(`Bonjour ${name}, tu as ${age} ans.`)
// 3
// const multiply = (a, b) => a * b;
// console.log(multiply(4, 5))
// 4
// const greet = (name = "Invité") => {
//     return `Bonjour ${name}`;
// };
// console.log(greet())
// console.log(greet("Sara"))
// 5
// const student = { name: "Sara" , age : 20}
// const { name, age } = student
// console.log(name, age)
// 6
// const colors = ["red", "blue", "green"]
// const [first, second] = colors
// console.log(first, second)
// 7
// const a = [1, 2]
// const b = [3, 4]
// const result = [...a, ...b]
// console.log(result)
// 8
// const sum = (...numbers) => {
//     let total = 0
//     for (let i = 0; i < numbers.length; i++) {
//         total += numbers[i]
//     }
//     return total
// }
// console.log(sum(2, 4, 6))
// 9
// const names = ["Ali", "Sara", "Omar"]
// for (const name of names) {
//     console.log(name);
// }
// 10
// const scores = [5, 8, 12, 18]
// const result = scores.find(score => score >= 10)
// console.log(result)
// 11
// const numbers = [1, 2, 3, 4]
// const doubled = numbers.map(n => n * 2)
// const even = numbers.filter(n => n % 2 === 0)
// console.log(doubled, even)
// 12
// const name = "Sara"
// const user = {
//     name,
//     greet() {return `Bonjour ${this.name}`;}
// }
// console.log(user.greet()