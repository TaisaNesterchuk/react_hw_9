document.write('<h1>Задача 2</h1>')
document.write('<h2>Користувач вводить кількість елементів. Створити масив, у якому перша половина заповнена 1-цями, а друга заповнена 7-ками. </h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {
      
   let numbers = Number((prompt('Введіть кількість елементів:')))

   let arr = new Array(numbers).fill(7).fill(1, 0, Math.floor(numbers / 2))

   document.write(`<h3>Масив елементів: ${arr.join(', ')}</h3>`)

}


