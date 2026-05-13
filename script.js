// età
const d = new Date();
const currentYear = d.getFullYear();
const birthYear = Number(prompt('What year were you born in?'));
const age = currentYear - birthYear;

//biglietto del treno
const pricePerKm = 0.21;
const kmToCover = Number(prompt('How many km do you have to cover?'));

let priceTicket = pricePerKm * kmToCover;

if (age < 18) {
    const discount = priceTicket * 0.20;
    finalPrice = priceTicket - discount;
}
else if (age > 65) {
    const discount = priceTicket * 0.40;
    finalPrice = priceTicket - discount;
}

//finalPrice
console.log ( `finalPrice: € ${finalPrice.toFixed(2)}` );
