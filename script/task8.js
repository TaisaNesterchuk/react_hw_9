document.write('<h1>Задача 8</h1>')
document.write('<h2>Дано масив номерів авто. Сформувати новий масив тих, які починаються на «А».</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const numbers = ['АВ4512', 'ВС1804', 'АІ3562', 'КВ8130', 'ВК6714']

   const numbersWithA = numbers.filter((num) => num[0] === 'А')

   document.write(`<h3>Масив номерів авто: ${numbers.join(', ')}</h3>`)
   document.write(`<h3>Новий масив номерів авто: ${numbersWithA.join(', ')}</h3>`)

}


