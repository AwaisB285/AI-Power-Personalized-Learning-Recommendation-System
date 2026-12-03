
const subjects = [
    "Mathematics",
    "Computer Science",
    "English",
    "Physics",
    "Statistics"
];

const studentsData = {
    Awais: {
        "Unit Test 1": [68, 75, 80, 65, 72],
        "Mid Term":     [82, 88, 85, 78, 72],
        "Unit Test 2": [85, 91, 87, 82, 80],
        "Final Exam":   [89, 94, 90, 86, 85]
    },

    Rahul: {
        "Unit Test 1": [72, 70, 78, 74, 68],
        "Mid Term":     [75, 82, 80, 78, 72],
        "Unit Test 2": [80, 85, 83, 81, 77],
        "Final Exam":   [84, 89, 86, 85, 82]
    },

    Priya: {
        "Unit Test 1": [85, 82, 88, 80, 84],
        "Mid Term":     [90, 89, 92, 86, 88],
        "Unit Test 2": [92, 91, 94, 89, 91],
        "Final Exam":   [95, 94, 96, 92, 94]
    }
};

const comparisonType = document.getElementById("comparisonType");
const studentSelect = document.getElementById("studentSelect");
const examOne = document.getElementById("examOne");
const examTwo = document.getElementById("examTwo");

const compareBtn = document.getElementById("compareBtn");
const resetBtn = document.getElementById("resetBtn");

const comparisonTableBody =
    document.getElementById("comparisonTableBody");

const insightsContainer =
    document.getElementById("insightsContainer");

let subjectChart = null;
let trendChart = null;

/* Calculate average */

function average(values) {
    if (!values.length) return 0;

    return values.reduce((sum, value) => sum + value, 0)
        / values.length;
}

/* Calculate percentage difference */

function difference(first, second) {
    return second - first;
}

/* Format percentage */

function formatPercent(value) {
    return `${value.toFixed(1)}%`;
}

/* Get selected student data */

function getSelectedData() {
    const student = studentSelect.value;

    return studentsData[student];
}

/* Update summary cards */

function updateSummary(firstScores, secondScores, firstName, secondName) {
    const firstAverage = average(firstScores);
    const secondAverage = average(secondScores);

    const change = difference(firstAverage, secondAverage);

    document.getElementById("firstAverage").textContent =
        formatPercent(firstAverage);

    document.getElementById("secondAverage").textContent =
        formatPercent(secondAverage);

    document.getElementById("improvement").textContent =
        `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`;

    document.getElementById("firstExamLabel").textContent =
        `${firstName} Average`;

    document.getElementById("secondExamLabel").textContent =
        `${secondName} Average`;

    const bestIndex = secondScores.indexOf(Math.max(...secondScores));

    document.getElementById("bestSubject").textContent =
        subjects[bestIndex];

    document.getElementById("bestSubjectScore").textContent =
        `${secondScores[bestIndex]}% in ${secondName}`;
}

/* Create comparison table */

function updateTable(firstScores, secondScores) {
    comparisonTableBody.innerHTML = "";

    subjects.forEach((subject, index) => {
        const first = firstScores[index];
        const second = secondScores[index];
        const change = second - first;

        let statusText = "No Change";
        let statusClass = "same";

        if (change > 0) {
            statusText = "Improved";
            statusClass = "improved";
        } else if (change < 0) {
            statusText = "Declined";
            statusClass = "declined";
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${subject}</td>
            <td>${first}%</td>
            <td>${second}%</td>
            <td>${change > 0 ? "+" : ""}${change}%</td>
            <td>
                <span class="status ${statusClass}">
                    ${statusText}
                </span>
            </td>
        `;

        comparisonTableBody.appendChild(row);
    });
}

/* Update subject comparison chart */

function updateSubjectChart(firstScores, secondScores, firstName, secondName) {
    const ctx = document.getElementById("subjectChart");

    if (subjectChart) {
        subjectChart.destroy();
    }

    subjectChart = new Chart(ctx, {
        type: "bar",

        data: {
            labels: subjects,

            datasets: [
                {
                    label: firstName,
                    data: firstScores,
                    backgroundColor: "#a5b4fc",
                    borderRadius: 6
                },
                {
                    label: secondName,
                    data: secondScores,
                    backgroundColor: "#4f46e5",
                    borderRadius: 6
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: value => value + "%"
                    }
                }
            },

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 18
                    }
                }
            }
        }
    });
}

/* Update performance trend chart */

function updateTrendChart(student) {
    const examNames = [
        "Unit Test 1",
        "Mid Term",
        "Unit Test 2",
        "Final Exam"
    ];

    const examAverages = examNames.map(exam =>
        average(studentsData[student][exam])
    );

    const ctx = document.getElementById("trendChart");

    if (trendChart) {
        trendChart.destroy();
    }

    trendChart = new Chart(ctx, {
        type: "line",

        data: {
            labels: examNames,

            datasets: [
                {
                    label: `${student} Average`,
                    data: examAverages,
                    borderColor: "#4f46e5",
                    backgroundColor: "#4f46e522",
                    fill: true,
                    tension: 0.35,
                    pointRadius: 5,
                    pointBackgroundColor: "#4f46e5"
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    min: 0,
                    max: 100,
                    ticks: {
                        callback: value => value + "%"
                    }
                }
            },

            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

/* Generate performance insights */

function updateInsights(firstScores, secondScores, firstName, secondName) {
    const firstAvg = average(firstScores);
    const secondAvg = average(secondScores);
    const change = secondAvg - firstAvg;

    const improvedSubjects = [];
    const declinedSubjects = [];

    subjects.forEach((subject, index) => {
        const difference = secondScores[index] - firstScores[index];

        if (difference > 0) {
            improvedSubjects.push(subject);
        } else if (difference < 0) {
            declinedSubjects.push(subject);
        }
    });

    const bestIndex = secondScores.indexOf(Math.max(...secondScores));
    const weakestIndex = secondScores.indexOf(Math.min(...secondScores));

    const insights = [];

    if (change > 0) {
        insights.push({
            icon: "📈",
            title: "Positive Progress",
            text: `Average score increased by ${change.toFixed(1)} percentage points from ${firstName} to ${secondName}.`
        });
    } else if (change < 0) {
        insights.push({
            icon: "⚠️",
            title: "Performance Decline",
            text: `Average score decreased by ${Math.abs(change).toFixed(1)} percentage points. Review recent study habits and exam preparation.`
        });
    } else {
        insights.push({
            icon: "➖",
            title: "Stable Performance",
            text: "The average score remained the same between the selected exams."
        });
    }

    insights.push({
        icon: "🏆",
        title: "Strongest Subject",
        text: `${subjects[bestIndex]} is the strongest subject with ${secondScores[bestIndex]}% in ${secondName}.`
    });

    insights.push({
        icon: "🎯",
        title: "Improvement Opportunity",
        text: `${subjects[weakestIndex]} has the lowest score (${secondScores[weakestIndex]}%). Focus on revision and practice in this subject.`
    });

    insightsContainer.innerHTML = "";

    insights.forEach(insight => {
        const card = document.createElement("div");
        card.className = "insight-card";

        card.innerHTML = `
            <span class="insight-icon">${insight.icon}</span>
            <div>
                <h3>${insight.title}</h3>
                <p>${insight.text}</p>
            </div>
        `;

        insightsContainer.appendChild(card);
    });
}

/* Main comparison function */

function comparePerformance() {
    const student = studentSelect.value;
    const firstExam = examOne.value;
    const secondExam = examTwo.value;

    const data = getSelectedData();

    let firstScores = [...data[firstExam]];
    let secondScores = [...data[secondExam]];

    const type = comparisonType.value;

    if (type === "students") {
        const firstStudentScores = Object.keys(studentsData)
            .map(name => average(studentsData[name][firstExam]));

        const secondStudentScores = Object.keys(studentsData)
            .map(name => average(studentsData[name][secondExam]));

        const studentNames = Object.keys(studentsData);

        subjects.splice(0, subjects.length, ...studentNames);

        firstScores = firstStudentScores;
        secondScores = secondStudentScores;

    } else {
        subjects.splice(
            0,
            subjects.length,
            "Mathematics",
            "Computer Science",
            "English",
            "Physics",
            "Statistics"
        );
    }

    updateSummary(
        firstScores,
        secondScores,
        firstExam,
        secondExam
    );

    updateTable(firstScores, secondScores);

    updateSubjectChart(
        firstScores,
        secondScores,
        firstExam,
        secondExam
    );

    updateTrendChart(student);

    updateInsights(
        firstScores,
        secondScores,
        firstExam,
        secondExam
    );
}

/* Events */

compareBtn.addEventListener("click", comparePerformance);

resetBtn.addEventListener("click", function() {
    comparisonType.value = "exams";
    studentSelect.value = "Awais";
    examOne.value = "Unit Test 1";
    examTwo.value = "Mid Term";

    comparePerformance();
});

/* Initial dashboard */

comparePerformance();
