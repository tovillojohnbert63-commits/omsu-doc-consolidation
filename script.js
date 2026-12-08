const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzyLUiChNQ3_RUQQkKi5303elv33wjfji8Zk1crmTNpqasH4BB_d4goXk_cFqpNx2UW/exec";

const form = document.getElementById("consolidationForm");
const unitSelect = document.getElementById("unitProgram");
const docSelect = document.getElementById("docTitle");
const fileInput = document.getElementById("documentFile");
const fileStatus = document.getElementById("fileStatus");
const feedbackMessage = document.getElementById("feedbackMessage");
const submitBtn = document.getElementById("submitBtn");

const DOCUMENTS_BY_UNIT = {
  "BSIT": [
    "03-B.1. OMSU-Form-IME-08",
    "03.B.2. OMSU-Form-IQA-14-A",
    "03.B.3. OMSU-Form-PAD-30",
    "03.B.4. OMSU-Form-VPA-26",
    "03.B.5. Complete documentation of the program's activities",
    "03.B.6. Complete documentation of Curriculum Review",
    "03.B.7. Complete documentation of student skills competitions",
    "03.B.8. Complete documentation of seminars/ workshops attended by students",
    "03.B.9. Academic program feasibility studies, for new programs",
    "03.B.10. OBE Framework ",
    "03.B.11. OMSU-Form-IQA-30",
    "03.B.12. OMSU-Form-IQA-28",
    "03.B.13. Program Outcomes Questionnaire for Graduating Students",
    "03.B.14. Program Outcomes Questionnaire for OJT Partners",
    "03.B.15. Program Outcomes Alignment of Questions for Analysis",
    "03.B.16. (OMSU-Form-IQA-34)",
    "03.B.17. Program Educational Objectives Questionnaire for Alumni",
    "03.B.18. Program Educational Objectives Questionnaire for Employer",
    "03.B.19. Program Educational Objectives Alignment of Questions for Analysis",
    "03.B.20. (OMSU-Form-IQA-29)",
    "03.B.21. (OMSU-Form-IQA-37)",
    "03.B.22. (OMSU-Form-IQA-38)",
    "03.B.23. (OMSU-Form-IQA-39)",
    "03.B.24. Faculty Development Program",
    "03.B.25. (OMSU-REC-COL-04)",
    "03.B.26.1. Major Core Faculty",
    "03.B.26.2. Professional Core Faculty",
    "03.B.26.3. General Education Faculty ",
    "03.B.27. (OMSU-REC-COL-02)",
    "03.B.28. (OMSU-REC-COL-05-A)",
    "03.B.29. (OMSU-Form-VPA-03-A)",
    "03.B.30. (OMSU-Form-VPA-22)",
    "03.B.31. (OMSU-Form-VPA-29)",
    "03.B.32. (OMSU-Form-VPA-23)",
    "03.B.33. Excuse letter and admission slip of students",
    "03.B.34. Cohort Survival Rate",
    "03.B.35. List of local, national, and international linkages, with MOA/MOU as supporting document",
    "03.B.36. Complete documentation of activities conducted with national and international partner agencies",
    "03.B.37. (OMSU-Form-IME-11)",
    "03.B.38. TESDA Certification, if any",
    "03.B.39. List of students with National Certification from TESDA, if applicable",
    "03.B.40. Provision for remedial measures to strengthen competency of the students",
    "03.B.41. Department policy regarding accommodation and assistance to students with special needs",
    "03.B.42. List of enrollees with special needs (IP, PWD, Foreign groups, etc.), if any",
    "03.B.43. Certification from NCIP/PWD ID, if any",
    "03.B.44. Certification from DSWD for PWD and IPs, if any",
    "03.B.45. Cohort survival rate of IPs and PWD students, if any",
    "03.B.46. (OMSU-Form-IME-04)",
    "03.B.47. Timeline/Calendar of Activities of the School/Program",
    "03.B.48. Organizational Chart of the School/Program",
    "03.B.49. Bulletin Board with posted updates and announcements",
    "03.B.50. ( Communication/Memo, Minutes, Attendance Records, Pictures)",
    "03.B.51. (Communication/Memo/Invitation, Program, Attendance Records, Pictures)",
    "03.B.52. Office Communications/Memos of the School/Program on the implementation of academic undertakings",
    "03.B.53. Office Memo of the School/Program Chair for the submission of syllabus",
    "03.B.54. Document showing that the results of performance rating are received by the faculty concerned",
    "03.B.55. Evidence of membership of the School/Program in networks and associations",
    "03.B.56. Request for purchase of equipment and other learning resources of the School/Program",
    "03.B.57. Inventory of ICT equipment in the offices of the School/Program",
    "03.B.58. Picture of outputs of office using ICT",
    "03.B.59. Evidence of internal and external communication using ICT in management",
    "03.B.60. (OMSU-REC-COL-06-A)",
    "03.B.61. Laboratory Schedules of the School/Program",
    "03.B.62. Laboratory Manual/procedures (general or specified to courses) of the School/Program",
    "03.B.63. Pictures of the School/Program laboratory with posted rules and guidelines",
    "03.B.64. (OMSU-REC-COL-07)",
    "03.B.65. (OMSU-Form-COL-18)",
    "03.B.66. Sample documentation of actual use of laboratories, equipment, and facilities of the School/Program",
    "03.B.67. Minutes of meeting of the School/Program regarding the development/upgrading of laboratories, equipment, and facilities, if any",
    "03.B.68. Student Academic Excellence: School/Program",
    "03.B.69. Documentation of the Review of the Goals, and Objectives of the School/Program",
    "03.B.70. Research/Study on the awareness and acceptability of the stakeholders on the VMGO of the institution"

  ],
  "BEED": [
    "03-B.1. OMSU-Form-IME-08",
    "03.B.2. OMSU-Form-IQA-14-A",
    "03.B.3. OMSU-Form-PAD-30",
    "03.B.4. OMSU-Form-VPA-26",
    "03.B.5. Complete documentation of the program's activities",
    "03.B.6. Complete documentation of Curriculum Review",
    "03.B.7. Complete documentation of student skills competitions",
    "03.B.8. Complete documentation of seminars/ workshops attended by students",
    "03.B.9. Academic program feasibility studies, for new programs",
    "03.B.10. OBE Framework ",
    "03.B.11. OMSU-Form-IQA-30",
    "03.B.12. OMSU-Form-IQA-28",
    "03.B.13. Program Outcomes Questionnaire for Graduating Students",
    "03.B.14. Program Outcomes Questionnaire for OJT Partners",
    "03.B.15. Program Outcomes Alignment of Questions for Analysis",
    "03.B.16. (OMSU-Form-IQA-34)",
    "03.B.17. Program Educational Objectives Questionnaire for Alumni",
    "03.B.18. Program Educational Objectives Questionnaire for Employer",
    "03.B.19. Program Educational Objectives Alignment of Questions for Analysis",
    "03.B.20. (OMSU-Form-IQA-29)",
    "03.B.21. (OMSU-Form-IQA-37)",
    "03.B.22. (OMSU-Form-IQA-38)",
    "03.B.23. (OMSU-Form-IQA-39)",
    "03.B.24. Faculty Development Program",
    "03.B.25. (OMSU-REC-COL-04)",
    "03.B.26.1. Major Core Faculty",
    "03.B.26.2. Professional Core Faculty",
    "03.B.26.3. General Education Faculty ",
    "03.B.27. (OMSU-REC-COL-02)",
    "03.B.28. (OMSU-REC-COL-05-A)",
    "03.B.29. (OMSU-Form-VPA-03-A)",
    "03.B.30. (OMSU-Form-VPA-22)",
    "03.B.31. (OMSU-Form-VPA-29)",
    "03.B.32. (OMSU-Form-VPA-23)",
    "03.B.33. Excuse letter and admission slip of students",
    "03.B.34. Cohort Survival Rate",
    "03.B.35. List of local, national, and international linkages, with MOA/MOU as supporting document",
    "03.B.36. Complete documentation of activities conducted with national and international partner agencies",
    "03.B.37. (OMSU-Form-IME-11)",
    "03.B.38. TESDA Certification, if any",
    "03.B.39. List of students with National Certification from TESDA, if applicable",
    "03.B.40. Provision for remedial measures to strengthen competency of the students",
    "03.B.41. Department policy regarding accommodation and assistance to students with special needs",
    "03.B.42. List of enrollees with special needs (IP, PWD, Foreign groups, etc.), if any",
    "03.B.43. Certification from NCIP/PWD ID, if any",
    "03.B.44. Certification from DSWD for PWD and IPs, if any",
    "03.B.45. Cohort survival rate of IPs and PWD students, if any",
    "03.B.46. (OMSU-Form-IME-04)",
    "03.B.47. Timeline/Calendar of Activities of the School/Program",
    "03.B.48. Organizational Chart of the School/Program",
    "03.B.49. Bulletin Board with posted updates and announcements",
    "03.B.50. ( Communication/Memo, Minutes, Attendance Records, Pictures)",
    "03.B.51. (Communication/Memo/Invitation, Program, Attendance Records, Pictures)",
    "03.B.52. Office Communications/Memos of the School/Program on the implementation of academic undertakings",
    "03.B.53. Office Memo of the School/Program Chair for the submission of syllabus",
    "03.B.54. Document showing that the results of performance rating are received by the faculty concerned",
    "03.B.55. Evidence of membership of the School/Program in networks and associations",
    "03.B.56. Request for purchase of equipment and other learning resources of the School/Program",
    "03.B.57. Inventory of ICT equipment in the offices of the School/Program",
    "03.B.58. Picture of outputs of office using ICT",
    "03.B.59. Evidence of internal and external communication using ICT in management ",
    "03.B.60. (OMSU-REC-COL-06-A)",
    "03.B.61. Laboratory Schedules of the School/Program",
    "03.B.62. Laboratory Manual/procedures (general or specified to courses) of the School/Program",
    "03.B.63. Pictures of the School/Program laboratory with posted rules and guidelines",
    "03.B.64. (OMSU-REC-COL-07)",
    "03.B.65. (OMSU-Form-COL-18)",
    "03.B.66. Sample documentation of actual use of laboratories, equipment, and facilities of the School/Program",
    "03.B.67. Minutes of meeting of the School/Program regarding the development/upgrading of laboratories, equipment, and facilities, if any",
    "03.B.68. Student Academic Excellence: School/Program",
    "03.B.69. Documentation of the Review of the Goals, and Objectives of the School/Program",
    "03.B.70. Research/Study on the awareness and acceptability of the stakeholders on the VMGO of the institution"
  ],
  "BSBA": [
    "03-B.1. (OMSU-Form-IME-08)",
    "03.B.2. OMSU-Form-IQA-14-A",
    "03.B.3. OMSU-Form-PAD-30",
    "03.B.4. OMSU-Form-VPA-26",
    "03.B.5. Complete documentation of the program's activities",
    "03.B.6. Complete documentation of Curriculum Review",
    "03.B.7. Complete documentation of student skills competitions",
    "03.B.8. Complete documentation of seminars/ workshops attended by students",
    "03.B.9. Academic program feasibility studies, for new programs",
    "03.B.10. OBE Framework ",
    "03.B.11. OMSU-Form-IQA-30",
    "03.B.12. OMSU-Form-IQA-28",
    "03.B.13. Program Outcomes Questionnaire for Graduating Students",
    "03.B.14. Program Outcomes Questionnaire for OJT Partners",
    "03.B.15. Program Outcomes Alignment of Questions for Analysis",
    "03.B.16. (OMSU-Form-IQA-34)",
    "03.B.17. Program Educational Objectives Questionnaire for Alumni",
    "03.B.18. Program Educational Objectives Questionnaire for Employer",
    "03.B.19. Program Educational Objectives Alignment of Questions for Analysis",
    "03.B.20. (OMSU-Form-IQA-29)",
    "03.B.21. (OMSU-Form-IQA-37)",
    "03.B.22. (OMSU-Form-IQA-38)",
    "03.B.23. (OMSU-Form-IQA-39)",
    "03.B.24. Faculty Development Program",
    "03.B.25. (OMSU-REC-COL-04)",
    "03.B.26.1. Major Core Faculty",
    "03.B.26.2. Professional Core Faculty",
    "03.B.26.3. General Education Faculty ",
    "03.B.27. (OMSU-REC-COL-02)",
    "03.B.28. (OMSU-REC-COL-05-A)",
    "03.B.29. (OMSU-Form-VPA-03-A)",
    "03.B.30. (OMSU-Form-VPA-22)",
    "03.B.31. (OMSU-Form-VPA-29)",
    "03.B.32. (OMSU-Form-VPA-23)",
    "03.B.33. Excuse letter and admission slip of students",
    "03.B.34. Cohort Survival Rate",
    "03.B.35. List of local, national, and international linkages, with MOA/MOU as supporting document",
    "03.B.36. Complete documentation of activities conducted with national and international partner agencies",
    "03.B.37. (OMSU-Form-IME-11)",
    "03.B.38. TESDA Certification, if any",
    "03.B.39. List of students with National Certification from TESDA, if applicable",
    "03.B.40. Provision for remedial measures to strengthen competency of the students",
    "03.B.41. Department policy regarding accommodation and assistance to students with special needs",
    "03.B.42. List of enrollees with special needs (IP, PWD, Foreign groups, etc.), if any",
    "03.B.43. Certification from NCIP/PWD ID, if any",
    "03.B.44. Certification from DSWD for PWD and IPs, if any",
    "03.B.45. Cohort survival rate of IPs and PWD students, if any",
    "03.B.46. (OMSU-Form-IME-04)",
    "03.B.47. Timeline/Calendar of Activities of the School/Program",
    "03.B.48. Organizational Chart of the School/Program",
    "03.B.49. Bulletin Board with posted updates and announcements",
    "03.B.50. ( Communication/Memo, Minutes, Attendance Records, Pictures)",
    "03.B.51. (Communication/Memo/Invitation, Program, Attendance Records, Pictures)",
    "03.B.52. Office Communications/Memos of the School/Program on the implementation of academic undertakings",
    "03.B.53. Office Memo of the School/Program Chair for the submission of syllabus",
    "03.B.54. Document showing that the results of performance rating are received by the faculty concerned",
    "03.B.55. Evidence of membership of the School/Program in networks and associations",
    "03.B.56. Request for purchase of equipment and other learning resources of the School/Program",
    "03.B.57. Inventory of ICT equipment in the offices of the School/Program",
    "03.B.58. Picture of outputs of office using ICT",
    "03.B.59. Evidence of internal and external communication using ICT in management ",
    "03.B.60. (OMSU-REC-COL-06-A)",
    "03.B.61. Laboratory Schedules of the School/Program",
    "03.B.62. Laboratory Manual/procedures (general or specified to courses) of the School/Program",
    "03.B.63. Pictures of the School/Program laboratory with posted rules and guidelines",
    "03.B.64. (OMSU-REC-COL-07)",
    "03.B.65. (OMSU-Form-COL-18)",
    "03.B.66. Sample documentation of actual use of laboratories, equipment, and facilities of the School/Program",
    "03.B.67. Minutes of meeting of the School/Program regarding the development/upgrading of laboratories, equipment, and facilities, if any",
    "03.B.68. Student Academic Excellence: School/Program",
    "03.B.69. Documentation of the Review of the Goals, and Objectives of the School/Program",
    "03.B.70. Research/Study on the awareness and acceptability of the stakeholders on the VMGO of the institution"
  ],
  "COLLEGE DEANS AND DIRECTORS FOR INSTRUCTION": [
    "03.A.1. (OMSU-FORM-IME-04)",
    "03.A.2. (OMSU-FORM-IME-04)",
    "03.A.3. (OMSU-FORM-IQA-14)",
    "03.A.4. (OMSU-FORM-PAD-30)",
    "03.A.5. Timeline/Calendar of Activities of the Collage/School",
    "03.A.6. Organization Chart of the Collage/School",
    "03.A.7. Bulletin Boards with posted updates and announcements",
    "03.A.8. Communication/Memo, Program, Special order if any, Attendance Record, Pictures, Evaluation Report",
    "03.A.9. Communication/ Memo, Minutes, Attendance Record, Pictures ",
    "03.A.10. Communication/ Memo/ Invitation, Program, Attendance Record, Pictures",
    "03.A.11. Communications/Memos of the College/School on the implementatinon of academic undertakings",
    "03.A.12. (OMSU- FORM- PAD-32)",
    "03.A.13. (OMSU-FORM- VPA-24)",
    "03.A.14. (OMSU-FORM-VPA-25)",
    "03.A.15. Record of the submission of required reports",
    "03.A.16. Document showing that the results of performance rating are received by the faculty concerned",
    "03.A.17. Evidence of membership of the Collage/ School in networks and Associations",
    "03.A.18. Request for purchase of of equipment and other learning resources of the Collage/School",
    "03.A.19. Inventory of ICT equipment in the office of the Collage/School",
    "03.A.20. Pictures of output of offices using ICT",
    "03.A.21. Evidence of internal and External communication using ICT in management",
    "03.A.22. OMSU-REC-COL-06-B",
    "03.A.23. Laboratory Schedule of the Collage/ School",
    "03.A.24. Laboratory/Manual/Procedures (general or specified to courses) of the College/School",
    "03.A.25. Pictures of the Collage/School laboratory with posted rules and guidelines",
    "03.A.26. OMSU-REC-COL-07",
    "03.A.27. OMSU-FORM-COL-18",
    "03.A.28. Sample documentation of actually use of laboratories equipment, and facilities of the Collage/School",
    "03.A.29. Minutes of meetings of the Collage/School regarding the development/ upgrading the laboratories, equipment, and facilities,if any",
    "03.A.30. Student Academic Excellence: College/School (Academic competition winners/Dean's Lister/ etc.)",
    "03.A.31. Documentation of the Review of the Goal, and Objectives of the Collage/ School",
    "03.A.32. Research/ Study on the awareness and acceptability of the stakeholders on the VMGO of the institution",
    "03.A.33. List the evidence of linkages with other higher education institution made by the Collage/School for exchange of the instructional materials"
  ],
  "SOLID WASTE MANAGEMENT COMMITTEE": [],
  "NATIONAL SERVICE TRAINING PROGRAM OFFICE": [],
  "INSTITUTIONAL DISASTER RISK REDUCTION AND MANAGEMENT OFFICE": [],
  "UNIVERSITY/CAMPUS LIBRARIAN": [],
  "ACCOUNTING OFFICE": [],
  "BUDGET OFFICE": [],
  "CASHIER'S OFFICE": [],
  "EXTENSION DIRECTOR": [],
  "MARKETING OFFICE": [],
  "RECORDS OFFICE": [],
  "REGISTRAR'S OFFICE": [],
  "RESEARCH DIRECTOR": [],
  "SECURITY SERVICE OFFICE": [],
  "HUMAN RESOURCE MANAGEMENT OFFICE": [],
  "SUPPLY OFFICER": []
};

unitSelect.addEventListener("change", () => {
  const selectedUnit = unitSelect.value;
  const docs = DOCUMENTS_BY_UNIT[selectedUnit] || [];

  docSelect.innerHTML = "";

  if (!selectedUnit || docs.length === 0) {
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.disabled = true;
    defaultOpt.selected = true;
    defaultOpt.textContent = docs.length === 0
      ? "No documents configured for this unit"
      : "Select Document No. and Title...";
    docSelect.appendChild(defaultOpt);
    docSelect.disabled = true;
    return;
  }

  const placeholderOpt = document.createElement("option");
  placeholderOpt.value = "";
  placeholderOpt.disabled = true;
  placeholderOpt.selected = true;
  placeholderOpt.textContent = "Select Document No. and Title...";
  docSelect.appendChild(placeholderOpt);

  docs.forEach((docName) => {
    const option = document.createElement("option");
    option.value = docName;
    option.textContent = docName;
    docSelect.appendChild(option);
  });

  docSelect.disabled = false;
});

fileInput.addEventListener("change", () => {
  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    const sizeKB = (file.size / 1024).toFixed(1);
    fileStatus.textContent = `Selected: ${file.name} (${sizeKB} KB)`;
  } else {
    fileStatus.textContent = "No file chosen";
  }
});

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = (error) => reject(error);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";
  feedbackMessage.style.color = "#1d4ed8";
  feedbackMessage.textContent = "Uploading document and saving record...";

  try {
    const file = fileInput.files[0];
    let fileData = "";
    let fileName = "";
    let mimeType = "";

    if (file) {
      fileData = await fileToBase64(file);
      fileName = file.name;
      mimeType = file.type || "application/octet-stream";
    }

    const payload = {
      unitProgram: unitSelect.value.trim(),
      docTitle: docSelect.value.trim(),
      docYear: document.getElementById("docYear").value.trim(),
      submittedBy: document.getElementById("submittedBy").value.trim(),
      designation: document.getElementById("designation").value.trim(),
      fileName: fileName,
      mimeType: mimeType,
      fileData: fileData
    };

    const response = await fetch(WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (result.status === "success") {
      feedbackMessage.style.color = "#15803d";
      feedbackMessage.textContent = "Successfully submitted and saved to Google Drive & Sheet!";
      form.reset();
      docSelect.innerHTML = '<option value="" disabled selected>Select Unit/Program first...</option>';
      docSelect.disabled = true;
      fileStatus.textContent = "No file chosen";
    } else {
      throw new Error(result.message || "Submission failed.");
    }
  } catch (error) {
    feedbackMessage.style.color = "#dc2626";
    feedbackMessage.textContent = "Error: " + error.message;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit";
  }
});

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeMenu = document.getElementById("themeMenu");
const themeSelect = document.getElementById("themeSelect");
const savedTheme = localStorage.getItem("omsuFormTheme") || "default";

document.documentElement.setAttribute("data-theme", savedTheme);
if (themeSelect) {
  themeSelect.value = savedTheme;
}

if (themeToggleBtn && themeMenu) {
  themeToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = themeMenu.hasAttribute("hidden");
    if (isHidden) {
      themeMenu.removeAttribute("hidden");
      themeToggleBtn.setAttribute("aria-expanded", "true");
    } else {
      themeMenu.setAttribute("hidden", "");
      themeToggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  themeMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", () => {
    if (!themeMenu.hasAttribute("hidden")) {
      themeMenu.setAttribute("hidden", "");
      themeToggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

if (themeSelect) {
  themeSelect.addEventListener("change", (e) => {
    const selectedTheme = e.target.value;
    document.documentElement.setAttribute("data-theme", selectedTheme);
    localStorage.setItem("omsuFormTheme", selectedTheme);
    if (themeMenu && themeToggleBtn) {
      themeMenu.setAttribute("hidden", "");
      themeToggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}