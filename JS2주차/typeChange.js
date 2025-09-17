console.log("52" - 273);
console.log("52" * 273);
console.log("52" / 273);
console.log("52" % 273);

console.log(52 - 273);
console.log(52 * 273);
console.log(52 / 273);
console.log(52 % 273);

let nan = Number("안녕하세요");
let undefinedVariable;

console.log(Boolean(0));
console.log(Boolean(nan));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefinedVariable));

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

//상수와 오류
// 상수를 선언
const constant = "변경할 수 없어요";
constant = "";
//출력
console.log(constant);