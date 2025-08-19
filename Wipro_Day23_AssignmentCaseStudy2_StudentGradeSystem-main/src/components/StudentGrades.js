import React from 'react';
import './StudentGrades.css';

const StudentGrades = () => {
  const students = [
    { id: 1, name: "Alice", mark1: 85, mark2: 90 },
    { id: 2, name: "Bob", mark1: 70, mark2: 65 },
    { id: 3, name: "Charlie", mark1: 50, mark2: 55 },
    { id: 4, name: "David", mark1: 95, mark2: 92 }
  ];

  const calculateTotal = (mark1, mark2) => mark1 + mark2;

  const getGrade = (total) => {
    if (total >= 180) return 'A';
    if (total >= 160) return 'B';
    if (total >= 140) return 'C';
    if (total >= 120) return 'D';
    return 'F';
  };

  return (
    <div className="grades-container">
      <h2>Student Grades</h2>
      <table className="grades-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Mark 1</th>
            <th>Mark 2</th>
            <th>Total Score</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => {
            const total = calculateTotal(student.mark1, student.mark2);
            const grade = getGrade(total);
            
            return (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.mark1}</td>
                <td>{student.mark2}</td>
                <td>{total}</td>
                <td className={`grade-${grade}`}>{grade}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StudentGrades;