interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "สมชาย", position: "โปรแกรมเมอร์", salary: 30000 },
    { id: 2, name: "สมหญิง", position: "นักออกแบบ", salary: 28000 },
    { id: 3, name: "สมปอง", position: "ผู้จัดการ", salary: 50000 },
    { id: 4, name: "สายใจ", position: "ฝ่ายบุคคล", salary: 27000 },
    { id: 5, name: "อนุชา", position: "วิศวกร", salary: 40000 },
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name === name);
}

console.log("=== รายชื่อพนักงานทั้งหมด ===");
for (const emp of employees) {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
}

const searchName = "สมปอง"; 
const found = findEmployeeByName(searchName);

console.log(`\n=== ผลการค้นหาชื่อ "${searchName}" ===`);
if (found) {
    console.log(`พบ: ID: ${found.id}, Name: ${found.name}, Position: ${found.position}, Salary: ${found.salary}`);
} else {
    console.log("ไม่พบพนักงานที่ค้นหา");
}
