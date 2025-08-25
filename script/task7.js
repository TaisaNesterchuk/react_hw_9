document.write('<h1>Задача 7</h1>')
document.write('<h2>Дано масив цін. Змінити цей масив так, що на ціни товарів, які більші за 1000 грн. дати 30% знижки.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const prices = [2000, 350, 4015, 284, 930, 567, 1540]

   const pricesDiscount = prices.map((price)=> price > 1000? Math.round(price - (price * 0.3)): price)

   document.write(`<h3>Масив цін: ${prices.join(', ')}</h3>`)
   document.write(`<h3>Масив цін зі знижками: ${pricesDiscount.join(', ')}</h3>`)

}


