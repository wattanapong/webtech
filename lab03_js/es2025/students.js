// data from the screenshot slides (../student.js)
const students = [
  {
    titleEn: "Miss", fnameEn: "KAMONAPAR", lnameEn: "NGAOPAN",
    titleTh: "นางสาว", fnameTh: "กมลณภา", lnameTh: "หง้าพันธ",
    code: "65021273", grade: "A",
  },
  {
    titleEn: "Mr.", fnameEn: "KORAWIT", lnameEn: "PORNPHANTHIWA",
    titleTh: "นาย", fnameTh: "กรวิชญ์", lnameTh: "พรพรรณทิวา",
    code: "65021284", grade: "B+",
  },
];

for (const std of students) {
  const { titleEn, fnameEn, lnameEn, code } = std;
  console.log(`${titleEn}${fnameEn} ${lnameEn} ${code}`);
}
console.log("+".repeat(30));

for (const std of students) {
  console.log(Object.values(std).join(" "));
}

// or build all lines at once
const lines = students.map(s => `${s.fnameEn} ${s.grade}`);
console.log(lines.join("\n"));
