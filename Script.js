// №22. Дроби
let a22 = 5.7;
let b22 = 2.3;
console.log(a22 + b22);
console.log(a22 - b22);
console.log(a22 * b22);

// №23. Отрицательные числа
let a23 = -15;
let b23 = 8;
console.log(a23 + b23);

// №24. Плюс перед переменными
let a24 = "125";
let b24 = +a24;
console.log(b24);
console.log(typeof b24);

// №25. Остаток от деления
let a25 = 157;
let b25 = 12;
console.log(a25 % b25);

// №26. Возведение в степень
let a26 = 7;
console.log(a26 ** 2);
console.log(a26 ** 3);

// №27. Приоритет операций
let a27 = 5 + 3 * 4 ** 2;
console.log(a27);

// №28. Строки
let name28 = "Daryn";
let surname28 = "Zharylgap";
let city28 = "Kokshetau";
console.log(name28, surname28, city28);

// №29. Сложение строк
let name29 = "Daryn";
let surname29 = "Zharylgap";
console.log(name29 + " " + surname29);

// №30. Длина строки
let text30 = "JavaScript";
console.log(text30.length);

// №31. Шаблонные строки
let name31 = "Daryn";
let age31 = 16;
console.log(`Меня зовут ${name31}, мне ${age31} лет`);

// №32. Многострочность
let card32 = `Имя: Daryn
Фамилия: Zharylgap
Город: Kokshetau
Возраст: 16
Специальность: Программист`;
console.log(card32);

// №33. Специальные значения
let text33 = "Имя:\tDaryn\nГород:\tKokshetau\nВозраст:\t16";
console.log(text33);
// №34. Undefined
let a34;
console.log(a34);

// №35. Null
let a35 = null;
console.log(a35);

// №36. True и False
let isStudent = true;
let isTeacher = false;
console.log(isStudent, isTeacher);

// №37. NaN
console.log("Hello" * 5);

// №38. Infinity
console.log(100 / 0);
console.log(-100 / 0);

// №39. Консоль
let name39 = "Student";
let age39 = 18;
let group39 = "РПО-25-1";
console.log(name39, age39, group39);

// №40. Тип данных
let a40 = 10;
let b40 = "Hello";
let c40 = true;
let d40 = null;
let e40;
console.log(typeof a40);
console.log(typeof b40);
console.log(typeof c40);
console.log(typeof d40);
console.log(typeof e40);

// №41. Ошибки в консоли (исправленный код)
let x41 = 10;
let y41 = 5;
console.log(x41 + y41);

// №42. Константы
const PI = 3.14;
let r = 5;
console.log(PI * r * r);

// №43. Автоматическое преобразование
console.log("10" + 5);
console.log("10" - 5);

// №44. Преобразование к числу
let a44 = Number("25");
let b44 = Number("40");
console.log(a44 + b44);

// №45. Ошибки преобразования
let a45 = Number("abc");
console.log(a45);
// №46. Преобразование дробных чисел
console.log(parseFloat("15.75"));

// №47. Выделение чисел
console.log(parseInt("250px"));

// №48. Преобразование к строке
console.log(String(2026));

// №49. Применение преобразования
console.log(String(12) + String(34));

// №50. Логический тип
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Hello"));
// №51.о