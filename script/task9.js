document.write('<h1>Задача 9</h1>')
document.write('<h2>Дано масив імен. Сформувати масив з перших літер цих імен.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const names = ['Олександр', 'Марія', 'Наталія', 'Андрій', 'Олена', 'Дмитро']

   const namesWithFirstLetter = names.map((num) => num[0])

   document.write(`<h3>Масив масив імен: ${names.join(', ')}</h3>`)
   document.write(`<h3>Масив перших літер імен: ${namesWithFirstLetter.join(', ')}</h3>`)

}


