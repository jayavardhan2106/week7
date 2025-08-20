class Student {
    constructor(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    getDetails() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`ROLLNO: ${this.rollNo} <br> NAME: ${this.name}`);
            }, 1000);
        });
    }
}
const student = new Student("JD", 6717);
student.getDetails().then(data => {
    document.writeln(data);
});