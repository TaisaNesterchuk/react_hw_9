document.write('<h1>Задача 1</h1>')
document.write('<h2>Користувач вводить кількість елементів. Створити масив, що складається з вказаної кількості елементів заповнених нулями.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {
   
   let numbers = Number((prompt('Введіть кількість елементів:')))

   let arr = new Array(numbers).fill(0)

   document.write(`<h3>Масив елементів: ${arr.join(', ')}</h3>`)
}
