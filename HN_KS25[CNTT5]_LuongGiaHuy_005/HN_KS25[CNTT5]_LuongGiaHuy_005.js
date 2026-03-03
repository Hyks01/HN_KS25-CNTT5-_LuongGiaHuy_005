let listEmployee = [];
let listPositionAllow = ["Developer", "Tester", "Manager", "Intern"];
let choice;
do {
choice = prompt(
    "//QUAN LY NHAN SU//\n" +
    "1. Khoi tao va hien thi danh sach\n" +
    "2. Them nhan vien\n" +
    "3. Xoa nhan vien\n" +
    "4. Sua nhan vien\n" +
    "5. Tim kiem nhan vien\n" +
    "6. Loc theo chuc vu\n" +
    "7. Tinh tong luong\n" +
    "8. Sap xep nhan vien theo luong\n" +
    "9. Tim kiem nhan vien theo khoang luong\n" +
    "0. Thoat\n\n" +
    "Chon chuc nang:"
    );

    if      (choice === "1") { initEmployee();        }
    else if (choice === "2") { addEmployee();         }
    else if (choice === "3") { deleteEmployee();      }
    else if (choice === "4") { updateEmployee();      }
    else if (choice === "5") { searchEmployee();      }
    else if (choice === "6") { filterByPosition();    }
    else if (choice === "7") { getTotalSalary();      }
    else if (choice === "8") { sortBySalary();        }
    else if (choice === "9") { searchBySalaryRange(); }
    else if (choice !== "0" && choice !== null) {
        alert("Chuc nang khong hop le, vui long chon lai.");
    }
} while (choice !== "0" && choice !== null);

alert("Da thoat chuong trinh.");

function checkHaveID(id) {
    for (let i = 0; i < listEmployee.length; i++) {
        if (listEmployee[i].id === id) {
            return true;
    }
    }
    return false;
}

function checkHaveName(name) {
    for (let i = 0; i < listEmployee.length; i++) {
        if (listEmployee[i].name === name) {
            return true;
     }
    }
    return false;
}

function checkPositionAllow(position) {
    for (let i = 0; i < listPositionAllow.length; i++) {
    if (listPositionAllow[i] === position) {
        return true;
    }
    }
    return false;
}

function buildEmployeeText(emp) {
    return "ID: " + emp.id + " | Ten: " + emp.name + " | Tuoi: " + emp.age + " | Luong: " + emp.salary + " | Chuc vu: " + emp.position;
}

function showListEmployee() {
    if (listEmployee.length === 0) {
        alert("Danh sach nhan vien trong.");
        return;
    }
    let output = "Danh sach nhan vien:\n";
    for (let i = 0; i < listEmployee.length; i++) {
        output = output + buildEmployeeText(listEmployee[i]) + "\n";
    }
    alert(output);
}
//case 1
function initEmployee() {
    listEmployee = [];
    listEmployee.push({ id: 1, name: "Luong Gia H",  age: 19, salary: 36000000, position: "Tester" });
    listEmployee.push({ id: 2, name: "Nguyen Van A", age: 28, salary: 18000000, position: "Developer" });
    listEmployee.push({ id: 3, name: "Tran Thi B",   age: 32, salary: 20000000, position: "Manager"   });
    listEmployee.push({ id: 4, name: "Le Van C",     age: 25, salary: 12000000, position: "Intern"    });
    showListEmployee();
}
//case 2
function addEmployee() {
    let id       = Number(prompt("Nhap ID nhan vien:"));
    let name     = prompt("Nhap ten nhan vien:");
    let age      = Number(prompt("Nhap tuoi nhan vien:"));
    let salary   = Number(prompt("Nhap luong nhan vien:"));
    let position = prompt("Nhap chuc vu (Developer / Tester / Manager / Intern):");

    if (checkHaveID(id)) {
        alert("ID da ton tai, vui long chon ID khac.");
        return;
    }
    if (checkHaveName(name)) {
        alert("Ten nhan vien da ton tai.");
        return;
    }
    if (age <= 18 || salary <= 0) {
        alert("Tuoi phai lon hon 18 va Luong phai la so lon hon 0.");
        return;
    }
    if (!checkPositionAllow(position)) {
        alert("Chuc vu khong hop le. Phai la mot trong cac gia tri: 'Developer', 'Tester', 'Manager', 'Intern'.");
        return;
    }

    let newEmployee = { id: id, name: name, age: age, salary: salary, position: position };
    listEmployee.push(newEmployee);
    alert("Da them nhan vien: " + name);
}

//case 3
function deleteEmployee() {
    let name = prompt("Nhap ten nhan vien can xoa:");

    if (!checkHaveName(name)) {
        alert("Ten nhan vien khong ton tai");
        return;
    }

    let isConfirm = confirm("Ban co chac chan muon xoa nhan vien " + name + " khong?");
    if (isConfirm) {
        for (let i = 0; i < listEmployee.length; i++) {
            if (listEmployee[i].name === name) {
                listEmployee.splice(i, 1);
                break;
            }
        }
        alert("Xoa nhan vien thanh cong!");
    } else {
        alert("Da huy xoa nhan vien.");
    }
}

//case 4
function updateEmployee() {
    let name = prompt("Nhap ten nhan vien can sua:");

    if (!checkHaveName(name)) {
        alert("Ten nhan vien khong ton tai!");
        return;
    }

    let newSalary   = Number(prompt("Nhap luong moi:"));
    let newPosition = prompt("Nhap chuc vu moi (Developer / Tester / Manager / Intern):");

    if (newSalary <= 0) {
        alert("Luong phai la so va lon hon 0");
        return;
    }
    if (!checkPositionAllow(newPosition)) {
        alert("Chuc vu khong hop le, phai la mot trong cac gia tri: 'Developer', 'Tester', 'Manager', 'Intern'");
        return;
    }

    for (let i = 0; i < listEmployee.length; i++) {
        if (listEmployee[i].name === name) {
            listEmployee[i].salary   = newSalary;
            listEmployee[i].position = newPosition;
            break;
        }
    }
    alert("Da cap nhat nhan vien: " + name);
}

//case 5
function searchEmployee() {
    let type = prompt("Tim kiem theo:\n1. Ten\n2. Chuc vu\n\nChon:");

    if (type === "1") {
        let name  = prompt("Nhap ten can tim:");
        let found = false;
        for (let i = 0; i < listEmployee.length; i++) {
            if (listEmployee[i].name === name) {
                let emp = listEmployee[i];
                alert("Nhan vien tim thay: " + emp.name + ", Luong: " + emp.salary + ", Chuc vu: " + emp.position);
                found = true;
                break;
            }
        }
        if (!found) {
            alert("Khong tim thay nhan vien ten: " + name);
        }
    } else if (type === "2") {
        let position = prompt("Nhap chuc vu can tim:");
        let found    = false;
        let output   = "Danh sach nhan vien co chuc vu " + position + ":\n";
        for (let i = 0; i < listEmployee.length; i++) {
            if (listEmployee[i].position === position) {
                output = output + buildEmployeeText(listEmployee[i]) + "\n";
                found  = true;
            }
        }
        if (found) {
            alert(output);
        } else {
            alert("Khong tim thay nhan vien voi chuc vu: " + position);
        }
    } else {
        alert("Lua chon khong hop le.");
    }
}

//case 6
function filterByPosition() {
    let position = prompt("Nhap chuc vu can loc (Developer / Tester / Manager / Intern):");

    if (!checkPositionAllow(position)) {
        alert("Chuc vu khong hop le. Phai la mot trong cac gia tri: 'Developer', 'Tester', 'Manager', 'Intern'.");
        return;
    }

    let found  = false;
    let output = "Danh sach nhan vien chuc vu " + position + ":\n";
    for (let i = 0; i < listEmployee.length; i++) {
        if (listEmployee[i].position === position) {
            output = output + buildEmployeeText(listEmployee[i]) + "\n";
            found  = true;
        }
    }
    if (found) {
        alert(output);
    } else {
        alert("Khong co nhan vien nao voi chuc vu: " + position);
    }
}

//case 7
function getTotalSalary() {
    if (listEmployee.length === 0) {
        alert("Danh sach nhan vien trong.");
        return;
    }
    let total = 0;
    for (let i = 0; i < listEmployee.length; i++) {
        total = total + listEmployee[i].salary;
    }
    alert("Tong luong cua cong ty hien tai la: " + total + " VND");
}

//case 8
function sortBySalary() {
    if (listEmployee.length === 0) {
        alert("Danh sach nhan vien trong.");
        return;
    }

    let order = prompt("Sap xep theo:\n1. Tang dan\n2. Giam dan\n\nChon:");
    if (order !== "1" && order !== "2") {
        alert("Lua chon khong hop le.");
        return;
    }

    let sortedList = [];
    for (let i = 0; i < listEmployee.length; i++) {
        sortedList.push(listEmployee[i]);
    }

    for (let i = 0; i < sortedList.length - 1; i++) {
        for (let j = 0; j < sortedList.length - 1 - i; j++) {
            let shouldSwap = false;
            if (order === "1" && sortedList[j].salary > sortedList[j + 1].salary) {
                shouldSwap = true;
            }
            if (order === "2" && sortedList[j].salary < sortedList[j + 1].salary) {
                shouldSwap = true;
            }
            if (shouldSwap) {
                let temp          = sortedList[j];
                sortedList[j]     = sortedList[j + 1];
                sortedList[j + 1] = temp;
            }
        }
    }

    let label  = order === "1" ? "tang dan" : "giam dan";
    let output = "Danh sach sap xep theo luong " + label + ":\n";
    for (let i = 0; i < sortedList.length; i++) {
        output = output + buildEmployeeText(sortedList[i]) + "\n";
    }
    alert(output);
}

//case 9
function searchBySalaryRange() {
    let min = Number(prompt("Nhap khoang luong thap:"));
    let max = Number(prompt("Nhap khoang luong cao:"));

    if (min <= 0 || max <= 0) {
        alert("Khoang luong phai la so duong.");
        return;
    }
    if (min >= max) {
        alert("Luong thap phai be hon luong cao.");
        return;
    }

    let found  = false;
    let output = "Danh sach nhan vien trong khoang luong " + min + " - " + max + ":\n";
    for (let i = 0; i < listEmployee.length; i++) {
        if (listEmployee[i].salary >= min && listEmployee[i].salary <= max) {
            output = output + buildEmployeeText(listEmployee[i]) + "\n";
            found  = true;
        }
    }
    if (found) {
        alert(output);
    } else {
        alert("Khong co nhan vien trong khoang luong nay");
    }
}
