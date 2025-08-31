// คลาส Course สำหรับเก็บข้อมูลวิชา
class Course {
    name: string;
    credits: number;

    constructor(name: string, credits: number) {
        this.name = name;
        this.credits = credits;
    }
}

// คลาส Student สำหรับเก็บข้อมูลนักเรียน
class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    // เมธอดเพื่อเพิ่มวิชาให้กับนักเรียน
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // เมธอดเพื่อคำนวณค่าเฉลี่ยเครดิต
    getAverageCredits(): number {
        if (this.courses.length === 0) return 0;
        const totalCredits = this.courses.reduce((sum, course) => sum + course.credits, 0);
        return totalCredits / this.courses.length;
    }
}

// ฟังก์ชันแสดงข้อมูลของนักเรียน
function displayStudentInfo(student: Student): void {
    console.log(`Student ID: ${student.studentID}, Name: ${student.name}`);
    console.log("Courses Enrolled:");

    student.courses.forEach(course => {
        console.log(` - ${course.name} (${course.credits} เครดิต)`);
    });

    console.log(`Average Credits: ${student.getAverageCredits().toFixed(2)}`);
    console.log("=" .repeat(30));
}

// ตัวอย่างการใช้งาน

// สร้างวิชาต่างๆ
const courseMath = new Course("คณิตศาสตร์", 3);
const courseScience = new Course("วิทยาศาสตร์", 4);
const courseHistory = new Course("ประวัติศาสตร์", 3);
const courseEnglish = new Course("ภาษาอังกฤษ", 2);

// สร้างนักเรียน
const student1 = new Student(1, "Alice");
student1.addCourse(courseMath);
student1.addCourse(courseScience);
student1.addCourse(courseHistory);
student1.addCourse(courseEnglish);

const student2 = new Student(2, "Bob");
student2.addCourse(courseMath);
student2.addCourse(courseScience);
student2.addCourse(courseEnglish);
student2.addCourse(courseHistory);

const student3 = new Student(3, "Charlie");
student3.addCourse(courseHistory);
student3.addCourse(courseEnglish);
student3.addCourse(courseMath);
student3.addCourse(courseScience);

// แสดงข้อมูลนักเรียนทุกคน
const students: Student[] = [student1, student2, student3];

students.forEach(displayStudentInfo);

// การเพิ่มวิชาใหม่
const newCourse = new Course("ศิลปะ", 3);

// เพิ่มวิชานี้ให้กับนักเรียนทั้งหมด
students.forEach(student => student.addCourse(newCourse));

// แสดงข้อมูลนักเรียนทุกคนหลังจากเพิ่มวิชาใหม่
console.log("\nAfter adding a new course (ศิลปะ):");
students.forEach(displayStudentInfo);
