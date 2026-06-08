console.log("Student Result Generation Started...");

function checkStudentRecord() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Checking Student Record...");
            resolve();
        }, 2000);
    });
}

function calculateMarks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Calculating Marks...");
            resolve({
                name: "Rahul",
                totalMarks: 450
            });
        }, 2000);
    });
}

function generateResult(student) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Generating Result...");

            let percentage = (student.totalMarks / 500) * 100;
            let grade = "A";

            resolve({
                ...student,
                percentage,
                grade
            });
        }, 2000);
    });
}

function resultGenerated() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Result Generated Successfully!");
            resolve();
        }, 2000);
    });
}

async function studentResultPortal() {
    await checkStudentRecord();

    const student = await calculateMarks();

    const result = await generateResult(student);

    await resultGenerated();

    console.log("\nStudent Name:", result.name);
    console.log("Total Marks:", result.totalMarks);
    console.log("Percentage:", result.percentage + "%");
    console.log("Grade:", result.grade);
}

studentResultPortal();