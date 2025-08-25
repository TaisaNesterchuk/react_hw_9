document.write('<h1>Задача 4</h1>')
document.write('<h2>Дано масив елементів. Вивести на екран елементи, що більші за 100.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const numbers = [22, 410, 5, 804, 62, 130, 68, 14, 5, 38]

   const numbersAbove100 = numbers.filter((num) => num > 100)

   document.write(`<h3>Масив елементів: ${numbers.join(', ')}</h3>`)
   document.write(`<h3>Масив елементів що більші за 100: ${numbersAbove100.join(', ')}</h3>`)

}


