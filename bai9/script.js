function getStudentSummary(student) {
  const { name, age, listMonHoc } = student;

  const totalScore = listMonHoc.reduce((sum, subject) => sum + subject.score, 0);

  let rawAverage = totalScore / listMonHoc.length;
  let averageScore = Math.round(rawAverage * 100) / 100;


  let classification = "";
  if (averageScore >= 8.5) classification = "Học sinh giỏi";
  else if (averageScore >= 7) classification = "Học sinh khá";
  else if (averageScore >= 5) classification = "Học sinh trung bình";
  else classification = "Học sinh yếu";

  let bestSubject = listMonHoc[0];
  let weakestSubject = listMonHoc[0];

  listMonHoc.forEach(subject => {
    if (subject.score > bestSubject.score) bestSubject = subject;
    if (subject.score < weakestSubject.score) weakestSubject = subject;
  });

  return `${name} is ${age} years old.\n` +
         `Average score: ${averageScore} → ${classification}\n` +
         `Best subject: ${bestSubject.subject} (${bestSubject.score})\n` +
         `Weakest subject: ${weakestSubject.subject} (${weakestSubject.score})`;
}

const student = {
  name: "Dev",
  age: 20,
  listMonHoc: [
    { subject: "Math", score: 9 },
    { subject: "English", score: 7.5 },
    { subject: "Physics", score: 6 },
    { subject: "Literature", score: 8.5 }
  ]
};

console.log(getStudentSummary(student));

