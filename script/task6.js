document.write('<h1>Задача 6</h1>')
document.write('<h2>Дано масив елементів. Усі елементи, які більші за перший елемент помножити на 2.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const numbers = [22, 40, 5, 84, 62, 13, 6, 14, 5]

   const modifiedNumbers = numbers.map((num) => num > numbers[0]? num * 2: num)

   document.write(`<h3>Масив елементів: ${numbers.join(', ')}</h3>`)
   document.write(`<h3>Масив змінених елементів: ${modifiedNumbers.join(', ')}</h3>`)
}


