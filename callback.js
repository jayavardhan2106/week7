class Student {
    constructor(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    display(callback) {
        callback(this);
    }
}
const student = new Student("JD", 6717);
student.display(function(stu) {
    document.writeln("ROLLNO: " + stu.rollNo + "<br>");
    document.writeln("NAME: " + stu.name);
});
