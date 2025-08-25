document.write('<h1>Задача 5</h1>')
document.write('<h2>Дано масив елементів. Знайти добуток додатних елементів.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const numbers = [-22, 4, 6, 24, -62, 13, 6, -14, -5]

   const positiveProduct = numbers.reduce((acc, num) => num > 0? acc * num: acc, 1)

   document.write(`<h3>Масив елементів: ${numbers.join(', ')}</h3>`)
   document.write(`<h3>Добуток додатних елементів: ${positiveProduct}</h3>`)

}


