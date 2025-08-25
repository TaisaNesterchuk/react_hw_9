document.write('<h1>Задача 3</h1>')
document.write('<h2>Користувач вводить кількість елементів. Створити масив, у якому перші 5 елементів заповнені 1-цями, а інші до кінця масиву заповнені 7-ками(тут використати цикл for..of).</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let numbers = Number((prompt('Введіть кількість елементів:')))

   let arr = new Array(numbers).fill(0)

   let i = 0
   for (let element of arr) {
      if(i < 5) arr[i] = 1
      else arr[i] = 7
      i++
   } 

   document.write(`<h3>Масив елементів: ${arr.join(', ')}</h3>`)
}


