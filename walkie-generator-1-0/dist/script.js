document.getElementById('generateWalk').addEventListener('click', function() {
let userName = 'Ray';
  console.log(`Hello ${userName}`);

let userQuestion = 'Where should I walk Onion today?';
  console.log(`${userName} wants to know: ${userQuestion}`);

let randomNumber = Math.floor(Math.random() * 12);
console.log(randomNumber);

let eightBall = ''
switch (randomNumber) {
  case 0:
    eightBall = 'Neighborhood Loop!';
    break;
    case 1:
    eightBall = 'Oso Trail Loop!';
    break;
    case 2:
    eightBall = 'Serrano Creek Southbound!';
    break;
    case 3:
    eightBall = 'Serrano Creek Northbound!';
    break;
    case 4:
    eightBall = 'Aliso Creek Trail!';
    break;
    case 5:
    eightBall = 'Lake Loop!';
    break;
    case 6:
    eightBall = 'Pac Park!';
    break;
    case 7:
    eightBall = 'Laguna Neighborhood!';
    break;
    case 8:
    eightBall = 'Conejo Park!';
    break;
    case 9:
    eightBall = 'HB Beach Path!';
    break;
    case 10:
    eightBall = 'SC Beach Path!';
    break;
    case 11:
    eightBall = 'Live Oak Canyon!';
    break;
}
  console.log(`The Walkie Generator 1.0 says: ${eightBall}`);

document.getElementById('output').innerText = `The Walkie Generator 1.0 says: ${eightBall}`;
});