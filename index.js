document.addEventListener('DOMContentLoaded', function() {
            // DOM elements
            const studentNameInput = document.getElementById('studentName');
            const numSubjectsInput = document.getElementById('numSubjects');
            const setupSubjectsBtn = document.getElementById('setupSubjectsBtn');
            const subjectInputsDiv = document.getElementById('subjectInputs');
            const generateReportBtn = document.getElementById('generateReportBtn');
            const reportSection = document.getElementById('reportSection');
            const reportDetailsDiv = document.getElementById('reportDetails');
            const newStudentBtn = document.getElementById('newStudentBtn');
            const resetBtn = document.getElementById('resetBtn');
            const inputSection = document.getElementById('inputSection');
            const nameError = document.getElementById('nameError');
            const subjectError = document.getElementById('subjectError');
            
            let subjects = [];
            let grades = [];
            
            // Setup subject inputs
            setupSubjectsBtn.addEventListener('click', function() {
                // Validate inputs
                let isValid = true;
                
                if (!studentNameInput.value.trim()) {
                    nameError.style.display = 'block';
                    isValid = false;
                } else {
                    nameError.style.display = 'none';
                }
                
                const numSubjects = parseInt(numSubjectsInput.value);
                if (isNaN(numSubjects) || numSubjects < 1 || numSubjects > 10) {
                    subjectError.style.display = 'block';
                    isValid = false;
                } else {
                    subjectError.style.display = 'none';
                }
                
                if (!isValid) return;
                
                // Create subject inputs
                subjectInputsDiv.innerHTML = '';
                for (let i = 0; i < numSubjects; i++) {
                    const subjectRow = document.createElement('div');
                    subjectRow.className = 'subject-row';
                    
                    const subjectInput = document.createElement('input');
                    subjectInput.type = 'text';
                    subjectInput.placeholder = `Subject ${i+1} Name`;
                    subjectInput.id = `subject${i}`;
                    
                    const gradeInput = document.createElement('input');
                    gradeInput.type = 'number';
                    gradeInput.min = 0;
                    gradeInput.max = 100;
                    gradeInput.placeholder = 'Grade (0-100)';
                    gradeInput.id = `grade${i}`;
                    
                    subjectRow.appendChild(subjectInput);
                    subjectRow.appendChild(gradeInput);
                    subjectInputsDiv.appendChild(subjectRow);
                }
                
                generateReportBtn.style.display = 'block';
            });
            
            // Generate report
            generateReportBtn.addEventListener('click', function() {
                subjects = [];
                grades = [];
                
                const numSubjects = parseInt(numSubjectsInput.value);
                let hasError = false;
                
                // Collect subject data
                for (let i = 0; i < numSubjects; i++) {
                    const subjectInput = document.getElementById(`subject${i}`);
                    const gradeInput = document.getElementById(`grade${i}`);
                    
                    if (!subjectInput.value.trim()) {
                        alert(`Please enter a name for subject ${i+1}`);
                        hasError = true;
                        break;
                    }
                    
                    const grade = parseInt(gradeInput.value);
                    if (isNaN(grade) || grade < 0 || grade > 100) {
                        alert(`Please enter a valid grade (0-100) for ${subjectInput.value}`);
                        hasError = true;
                        break;
                    }
                    
                    subjects.push(subjectInput.value);
                    grades.push(grade);
                }
                
                if (hasError) return;
                
                // Calculate total and average
                let total = 0;
                for (let grade of grades) {
                    total += grade;
                }
                const average = Math.floor(total / grades.length);
                
                // Determine grade level
                let gradeLevel;
                if (average >= 90) {
                    gradeLevel = "A";
                } else if (average >= 80) {
                    gradeLevel = "B";
                } else if (average >= 70) {
                    gradeLevel = "C";
                } else if (average >= 60) {
                    gradeLevel = "D";
                } else {
                    gradeLevel = "F";
                }
                
                // Generate report HTML
                let reportHTML = `
                    <h3>Name: ${studentNameInput.value.toUpperCase()}</h3>
                    <table>
                        <tr>
                            <th>Subject</th>
                            <th>Grade</th>
                        </tr>
                `;
                
                for (let i = 0; i < subjects.length; i++) {
                    reportHTML += `
                        <tr>
                            <td>${subjects[i]}</td>
                            <td>${grades[i]}</td>
                        </tr>
                    `;
                }
                
                reportHTML += `
                    </table>
                    <div class="grade-summary">
                        <div class="grade-box">
                            <div>Average</div>
                            <div style="font-size: 24px; font-weight: bold;">${average}%</div>
                        </div>
                        <div class="grade-box grade-${gradeLevel}">
                            <div>Final Grade</div>
                            <div style="font-size: 24px; font-weight: bold;">${gradeLevel}</div>
                        </div>
                    </div>
                `;
                
                reportDetailsDiv.innerHTML = reportHTML;
                reportSection.style.display = 'block';
                inputSection.style.display = 'none';
            });
            
            // Add new student
            newStudentBtn.addEventListener('click', function() {
                reportSection.style.display = 'none';
                inputSection.style.display = 'block';
                
                // Clear previous inputs but keep number of subjects
                studentNameInput.value = '';
                subjectInputsDiv.innerHTML = '';
                generateReportBtn.style.display = 'none';
            });
            
            // Reset everything
            resetBtn.addEventListener('click', function() {
                reportSection.style.display = 'none';
                inputSection.style.display = 'block';
                
                // Clear all inputs
                studentNameInput.value = '';
                numSubjectsInput.value = '';
                subjectInputsDiv.innerHTML = '';
                generateReportBtn.style.display = 'none';
                nameError.style.display = 'none';
                subjectError.style.display = 'none';
            });
        });