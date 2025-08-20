class Student {
    constructor(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    async getDetails() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`ROLLNO: ${this.rollNo} <br> NAME: ${this.name}`);
            }, 1000);
        });
    }
}
(async () => {
    const student = new Student("JD", 6717);
    const details = await student.getDetails();
    document.writeln(details);
})();
