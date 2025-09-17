let pi = 3.14159265
let radius = 10;
console.log(`둘레: ${2 * pi * radius}`);
console.log(`넓이: ${pi * radius * radius}`);
console.log("둘레: ", 2 * pi * radius);
console.log("넓이: ", 2 * pi * radius * radius);

let number = 10;
number++;
console.log(number);
number--;
console.log(number);
++number;
console.log(number);
console.log(number--);
console.log(++number);
console.log(number); number += 1;
console.log(number); number -= 1;
console.log(number);

console.log(Number("52"));
console.log(Number("52.273"));
console.log(Number(true));
console.log(Number(false));
console.log(Number("안녕하세요"));

let nan = Number("안녕하세요");

console.log(nan == nan);
console.log(nan != nan);

console.log(isNaN(nan));

let alpha;
console.log(typeof("hi"));
alpha = 10;
console.log(typeof(alpha));
alpha += 0.23;
console.log((alpha));
console.log(typeof(alpha));

alpha = String(alpha);
console.log(typeof(alpha))


let undefinedVariable;

console.log(Boolean(0));
console.log(Boolean(nan));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefinedVariable));

console.log("52" - 273);
console.log("52" * 273);
console.log("52" / 273);
console.log("52" % 273);

console.log(!!0);
console.log(!!nan);
console.log(!!"");
console.log(!!null);
console.log(!!undefinedVariable);

//비교연산자와 일치 연산자의 차이
console.log(`52 == "52": ${52 == "52"}`);
console.log(`52 === "52": ${52 === "52"}`);
console.log();
console.log(`0 == "": ${0 == ""}`);
console.log(`0 === "": ${0 === ""}`);

//

