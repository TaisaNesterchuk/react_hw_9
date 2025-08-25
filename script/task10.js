document.write('<h1>Задача 10</h1>')
document.write('<h2>Дано масив цін у грн. Податок складає 20%. Сформувати масив, який буде містити величину сплаченого податку у грн.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const prices = [200, 350, 415, 284, 930, 567]

   const taxes = prices.map((price)=> Math.round(price * 0.2))

   document.write(`<h3>Масив цін: ${prices.join(', ')}</h3>`)
   document.write(`<h3>Масив податків: ${taxes.join(', ')}</h3>`)
}


