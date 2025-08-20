function Student(name, rollNo) {
    let _name = name;
    let _rollNo = rollNo;

    return {
        getName: function() {
            return _name;
        },
        getRollNo: function() {
            return _rollNo;
        }
    };
}

const student = Student("JD", 6717);
document.writeln("ROLLNO: " + student.getRollNo() + "<br>");
document.writeln("NAME: " + student.getName());