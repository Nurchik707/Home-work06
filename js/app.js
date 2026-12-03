function greet(name) {
    return `Привет, ${name}!`
}
console.log (greet ("Ашмат"));
console.log (greet ("Ташмат"));
console.log (greet ("Балтабай"));
console.log (greet ("Тешебай"));

const sum = function(a, b) {
    return a + b;
}
const subtract = function(a ,b) {
    return a + b;
}
const multiply = function(a, b) {
    return a + b 
}
const divide = function(a, b) {
    if (b === 0) {
        return "Деление на ноль невозможно"
    }
    return a / b;
};
console.log(sum(10,5));
console.log(subtract(10,5));
console.log(multiply(10,5));
console.log(divide(10,5));
console.log(divide(10,0));

function checkage (age){
    if(age < 0){
        return"некорекный возраст"       
    }else if (age < 18 ) {
        return "Доступ запрещен";
    }else{
        return "Доступ разрещен";
    }
}

console.log(checkage(15));
console.log(checkage(18));
console.log(checkage(25));
console.log(checkage(-5));

const calculateDiscount = function(price, discount) {
    if (discount < 0 || discount > 100) {
        return "Некорректная скидка";
    }

    let discountAmount = price * discount / 100;

    let finalPrice = price - discountAmount;

    return finalPrice;
};

console.log(calculateDiscount(25600, 10));
console.log(calculateDiscount(15400, 20));
console.log(calculateDiscount(13400, 50));

function getAverage(grades) {
    const sum = grades.reduce((total, grade) => total + grade, 0);

    return sum / grades.length;
}

function getStatus(average) {
    if (average >= 4.5) {
        return "Отличник";
    } else if (average >= 3.5) {
        return "Хорошист";
    } else if (average >= 3) {
        return "Удовлетворительно";
    } else {
        return "Не успевает";
    }
}

const grades = [5, 4, 5, 3, 4];

const average = getAverage(grades);
const status = getStatus(average);

console.log("Средняя оценка:", average);
console.log("Статус:", status);