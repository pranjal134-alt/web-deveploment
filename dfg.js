class Employee {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    work() {
        console.log(this.name + " is working");
    }

    showDetails() {
        console.log(this.id, this.name);
    }
}
class Developer extends Employee {
    constructor(id, name, language) {
        super(id, name);
        this.language = language;
    }

    work() {
        console.log(this.name + " writes " + this.language);
    }

    writeCode() {
        console.log("Writing Code");
    }
}
class FrontendDeveloper extends Developer {
    constructor(id, name, language, framework) {
        super(id, name, language);
        this.framework = framework;
    }

    work() {
        console.log(this.name + " uses " + this.framework);
    }

    buildUI() {
        console.log("Building UI");
    }
}
class Manager extends Employee {
    constructor(id, name, teamSize) {
        super(id, name);
        this.teamSize = teamSize;
    }

    work() {
        console.log(this.name + " manages team");
    }

    conductMeeting() {
        console.log("Meeting Started");
    }
}
let employee = new Employee(101, "A");
let frontendDev = new FrontendDeveloper(102, "B", "JavaScript", "React");
let manager = new Manager(103, "C", 10);
employee.work();
employee.showDetails();
frontendDev.work();
frontendDev.writeCode();
frontendDev.buildUI();
manager.work();
manager.conductMeeting();