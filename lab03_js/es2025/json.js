// JSON = text format: double quotes, no functions/comments
const text = '{"code":"65021284","fnameEn":"KORAWIT","grade":"A"}';

const student = JSON.parse(text);          // text → object
console.log(student.fnameEn);              // KORAWIT

student.grade = "B+";
const back = JSON.stringify(student);      // object → text
const pretty = JSON.stringify(student, null, 2);   // indented
console.log(back);
console.log(pretty);

// JSON.parse throws on invalid text
try {
  JSON.parse("{code: 1}");                 // keys need "quotes"
} catch (err) {
  console.log(err.name);                   // SyntaxError
}
