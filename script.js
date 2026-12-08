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

  "SOLID WASTE MANAGEMENT COMMITTEE": [
    "03-AA.1 Updated portfolio of the head",
    "03-AA.2 Organizational and Functional Chart",
    "03-AA.3 Special Order of Waste Management Committee Member and Functions",
    "03-AA.4 Solid Waste Management Program",
    "03-AA.5 Schedule of Monitoring",
    "03-AA.6 Proof of implementation of Solid Waste Management Program",
    "03-AA.7 Inventory of unserviceable equipments and materials",
    "03-AA.8 Material Recovery Facility (picture)",
    "03-AA.9 Accomplishment Report of the Head"
  ],

  "NATIONAL SERVICE TRAINING PROGRAM OFFICE": [
    "03.AD.1. Updated portfolio of the NSTP director",
    "03.AD.2. Copy of training design and approved budget for seminars workshops in NSTP",
    "03.AD.3. Copy of communication of different NSTP activities",
    "03.AD.4. Documentation of NSTP/CWTS activities (i.e earthquake and fire drill, emergency drills",
    "03.AD.5. Accomplishment report of NSTP Director",
    "03.AD.6. Pictures of socialization/social activities together with other employees with complete narration",
  ],

  "INSTITUTIONAL DISASTER RISK REDUCTION AND MANAGEMENT OFFICE": [
    "03.A1.Updated Portfolio of IDRRM Coordinator",
    "03.A2.Copy of Training Design and approved budget for Seminars/Workshops in Disaster and Risk Reduction equipment",
    "03.A3. Proof of purchased of Disaster and Risk Reduction equipment",
    "03.A4.Proof of disbursement/allocation for Disaster and Risk Reduction plan",
    "03.A5.Copy of communication of different IDRRM activities",
    "03.A6.Documention of IDRRM activities (i.e. earkquake and fire drill, emergency drills)",
    "03.A7.Accomplishment report of IDRRM Coordinator",
    "03.A8.Pictures of socialization/social activities together with other employees with complete narration",
  ],

  "UNIVERSITY/CAMPUS LIBRARIAN": [
    "03.F.1. Updated Portfolio of Librarian",
    "03.F.2. Updated copy of the core collection",
    "03.F.3. Updated library holdings per collage per program",
    "03.F.4. Updated list and organizational chart of library committee",
    "03.F.5. Library manual",
    "03.F.6. Document on the designation/plantilla of the librarian",
    "03.F.7. Annual accomplishment report",
    "03.F.8. Memorandum of agreement of linkages with other institutions for exchange of materials",
    "03.F.9. Seating capacity of the library per collage per program",
    "03.F.10. Schedule of the duty of the library staff",
    "03.F11.Minutes of the meetings of the library committee",
    "03.F12.Documentation of committee meetings",
    "03.F13.Copies of request letters for books from colleges",
    "03.F14.List of exchanged/received materials",
    "03.F15.Proof of purchase of books",
    "03.F16.Inventory of library equipment",
    "03.F17.Pictures of the library 3R colored",
    "03.F18.Proof of library utilization",
    "03.F19.Accomplishment report of the librarian and the JOs",
  ],

  "ACCOUNTING OFFICE": [
    "03.H.1. Copy of Annual Financial Report",
    "03.H.2. Accomplishment Report of the Unit Head",
    "03.H.3.Point Received from DBM or other government/non-government agencies",
  ],

  "BUDGET OFFICE": [
    "03.L.1. Updated education portfolio of the unit head (PDS, latest certificates)",
    "03.L.2. Accomplishment report of Budget Officer/staff/job order",
    "03.L.3. Sample copies of approved PPMP",
    "03.L.4. Copy of Financial Development Plan",
    "03.L.5. Report submitted to DBM on financial status of the institution",
    "03.L.6. Program of Receipt and Expenditures",
    "03.L.7. Copy of minutes of meetings during budget preparation",
    "03.L.8.1. Cultural development",
    "03.L.8.2. Athletic and sports development",
    "03.L.8.3. Medical and dental services",
    "03.L.8.4. Library",
    "03.L.8.5. Student body organization",
    "03.L.8.6. Guidance and counseling",
    "03.L.8.7. Improvement of laboratory/shops",
    "03.L.8.8. Repair and maintenance of facilities and equipment",
    "03.L.8.9. Purchase of new equipment, supplies and materials",
    "03.L.8.10. Replacement of old unserviceable equipment",
    "03.L.8.11. Construction of new facilities; as needed",
    "03.L.8.12. Extension and community service",
    "03.L.8.13. Improvement/expansion of physical plant",
    "03.L.8.14. Disaster and risk reduction",
    "03.L.8.15. Auxiliary services; and",
    "03.L.9. Copy of Budget Utilization and pictures for improvement/expansion of physical plants",
    "03.L.10. Approved Budget for Extension",
    "03.L.11. Approved Budget for Research",
    "03.L.12. Pictures of socialization or social activities together with other employees, with complete narration",
  ],

  "CASHIER'S OFFICE": [
    "03.M.1. Update portfolio of the unit heads (PDS, latest certificate of seminars/training)",
    "03.M.2. Samples of vouchers for travel of faculty for trainings, seminars, conferences in local, national, regional and international levels",
    "03.M.3.1. Maternity leave/paternity leave with pay",
    "03.M.3.2. Tuition fee discount for faculty and their depends",
    "03.M.3.3. Clothing/uniform allowance",
    "03.M.3.4. Performance Based Bonus",
    "03.M.3.5. Anniversary bonus",
    "03.M.3.6. Stipend of faculty scholars",
    "03.M.3.7. Thesis/dissertation assistance/allowance",
    "03.M.3.8. Honoraria/incentive for conducting research",
    "03.M.3.9. Honoraria/incentive for the production of instructional materials",
    "03.M.3.10. Tuition fee discount for faculty",
    "03.M.3.11. Study leave",
    "03.M.3.12. Sabbatical leave",
    "03.M.3.13. Compensatory leave credit",
    "03.M.3.14. Payroll",
    "03.M.3.15. Overload pay",
    "03.M.3.16. Payroll/Honoraria/incentive for research adviser, critic reader and analyst",
    "03.M.3.17.  Hoonoraria/incentive for conducting/presenting research paper",
    "03.M.3.18. Incentives received by students in their research",
    "03.M.4. Payroll/voucher for retired employees",
    "03.M.5. Payroll/vouchers for payment of researches conducted (faculty & students)",
    "03.M.6. Records of payment/s made by the faculty for house rental",
    "03.M.7. Samples of voucher for the benifits/financial assistance received by faculty and student scholars",
    "03.M.8. Payrolls of JOs,SAs who are working in the laboratory",
    "03.M.9. Samples of payrolls for hononaria, tuition fees, allowance and other benifits granted to these scholars",
    "03.M.10. Samples of payroll of salary and benifits granted to the auxiliary services (janitorial/repair/maintenance/security)",
    "03.M.11. Proof of financial support for active membership in professional organizations.",
    "03.M.12. Student registration forms with computation of payment, per program",
    "03.M.13. Copy for payroll/ voucher dor auxiliary personel",
    "03.M.14. Copy of voucher / payroll hononaria for extension provider/ speakers",
    "03.M.15. Copy of voucher/ payroll hononaria for research provider/speakers",
    "03.M.16. Copy of additional incentives received by faculty and staff from the Institution's saving",
    "03.M.17. Pictures of socialization or social activities together with other staff with complete narration and with program (latest)" 
  ],
  "EXTENSION DIRECTOR": [
    "03.0.1. Updated portfolio of Extention Director",
    "03.O.2. Extension manual of the Institution",
    "03.O.3. Copy of Extension journal of the Institution",
    "03.O.4. Copy of Approved Extension agenda",
    "03.O.5. Latest Attendance and pictures in the formulation of the Extension Agenda",
    "03.O.6. Updated list and inventory of facilities and equipment used in extension activities",
    "03.O.7. Profile matrix of Extension staff",
    "03.O.8. Organizational chart (hard and soft copy)",
    "03.O.9. List and inventory of supplies and materials",
    "03.O.10. Picture of Extension office (in and out)",
    "03.O.11. Copy of Approved budget allocation for per college per program",

  ],
  "MARKETING OFFICE": [
    "03.R.1. Posting of EFFIP reports.( trial balance,balance sheet,IGP production &etc)",
    "03.R.2. Incentives/royalty of faculty who are involved in production ( %)",
    "03.R.3. Updated organization chart (latest)",
    "03.R.4. List of staff and profile including PDS (2019) and health record",
    "03.R.5. Updated report on ocular inspection/sanitary of IGP, Production etc. of EFFIP",
    "03.R.6. Copy of transparency on profit sharing of faculty",
    "03.R.7. Inventory of equipment and materials",
    "03.R.8. Accomplishment Report of the head and the JOS",
  ],
  "RECORDS OFFICE": [
    "03.V.1. Updated portfolio of the head (PDS, Certificates of seminars)",
    "03.V.2. Policy/Guidelines and procedure to ensure the security and confidentiality of records",
    "03.V.3. Electronic record management system (Kiosk alike)",
    "03.V.4. System (print screen)",
    "03.V.5. Policy/System of Record keeping",
    "03.V.6. Pictures of records in cabinet",
    "03.V.7. Copy of memos for submission of updated documents",
    "03.V.8. Summary report of the Records Officer on the inventory filed in the College/Repository",
    "03.V.9. Copy of Faculty and staff IPCR and OPCR result, if there's any",
    "03.V.10. Updated NOSA of Faculty",
    "03.V.11. Updated lists of active and in-active 201 files of faculty and staff",
    "03.V.12. Communication flow chart",
    "03.V.13. Photocopy of logbook used for listing the authenticated and certified documents",
    "03.V.14. Plantilla / appointment / recommendation for auxiliary services personnel",
    "03.V.15. Copy of Notice of Salary Adjustment",
    "03.V.16. Accomplishment Report of the Head and the JOs",
  ],
  "REGISTRAR'S OFFICE": [
    "03.W.12.1. AB History",
    "03.W.12.2.BS in Dev Com",
    "03.W.12.3.BS in Social work",
    "03.W.12.4.BS in accounting & information system",
    "03.W.12.5.BS in office administration",
    "03.W.12.6.Bachellor in public engineering",
    "03.W.12.7.BS in industrial engineering",
    "03.w.13.Sample of students' registration form per year per semester",
    "03.W.14.Sample of transcript of records(at least 2 of the above mentioned program)",
    "03.W.15.Sample of completion of grades (if possible, all programs mentioned above)",
    "03.W.16.List of students with academic deficiencies",
    "03.W.17.Accomplishment report of the head and the JOs",
    "03.W1.Updated personal data sheet of the registrar",
    "03.W2.list of foreign students,if any",
    "03.W3.List of failed, dropped, incomplete,transferees(incoming and outgoing students)",
    "03.W4.List of graduating students",
    "03.W5.policy on accepting foreign students",
    "03.W6.Policy on enrollment for regular and graduating students",
    "03.W7.Policy on students returnees",
    "03.W8.Policy on the enrollment of irregular students",
    "03.W9.Policy on the enrollment of the children of faculty and staff",
    "03.W10.computer program/system used to access students records",
    "03.w11.enrollment report per semester per college",

  ],
  "RESEARCH DIRECTOR": [
    "03.X.1. Updated portfolio of Research Director",
    "03.X.2. Research manual of the Institution",
    "03.X.3. Copy of Research journal of the Institution (latest)",
    "03.X.4. Copy of Approved research agenda",
    "03.X.5. Research Unit Organizational chart (hard and soft copy)",
    "03.X.6. Action Plan of Research Unit",
    "03.X.7. Attendance and pictures in the formation of the Research Agenda",
    "03.X.8. List of published research by the Director",
    "03.X.9. Matrix of Research Linkages",
    "03.X.10. Copy of Budget for research",
    "03.X.11. List and inventory of facilities and equipment such as internet, statistical software and other ICT resources",
    "03.X.12. Profile matrix of research staff",
    "03.X.13. Picture of research office (in and out)",
    "03.X.14. Approved budget allocation for per college per program",
    "03.X.15. Monitoring Report of RDE Unit (Accomplishment Report for past 3 years)",
  ],
  "SECURITY SERVICE OFFICE": [
    "03.V. Accomplishment report of the Head and the Security Personnel",
    "03.V. Implementation of the policies and procedures",
    "03.V. Logbook or report",
    "03.V. Manual of operations",
    "03.V. Memorandum of agreement with security agency",
    "03.V. Policy on hiring of security",
    "03.V. System/Policy on Traffic Safety",
    "03.V. Updated list of security personnel from agency",
    "03.V. Updated portfolio of Head",
  ],
  "HUMAN RESOURCE MANAGEMENT OFFICE": [
    "03.Q.1. Update portfolio of the unit head (PDS, latest certificate of seminars)",
    "03.Q.2. Human Resources Development Plan/Program",
    "03.Q.3. Copy of faculty Staff Development program",
    "03.Q.4.1. Sick leave",
    "03.Q.4.2. Study leave (with or without pay)",
    "03.Q.4.3. Vacation leave",
    "03.Q.4.4. Sabbatical leave",
    "03.Q.4.5. Compensatory leave credits",
    "03.Q.5.1.Dev Com",
    "03.Q.5.2. AB History",
    "03.Q.5.3. Social Work",
    "03.Q.5.4. Bachelor in Public Administration (BPA)",
    "03.Q.5.5. BSAIS",
    "03.Q.5.6. BSOA",
    "03.Q.5.7. BS Electrical Engineering",
    "03.Q.5.8. BS Industrial Engineering",
    "03.Q.6. CSC Policy on Recruitment/Hiring and promotion",
    "03.Q.7. Hiring system published and well-desseminated through various means of communication such as: Print media, Broadcast media, website, bulletin boards.",
    "03.Q.8. Criteria for recruitment and selection (matrix of qualified applicants)",
    "03.Q.9. Forms use during recruitment and selection process such as; interview sheet, demo teaching, medical examination, psychological examination and other forms applicable",
    "03.Q.10. Policy whenever vacancies/leaves of absenceoccur during the term",
    "03.Q.11. Policy on Flex-Time implementation",
    "03.Q.12. Office memo for extension, renewal and termination of appointment",
    "03.Q.13. letter of HR to CSC for the approval of appointment of status",
    "03.Q.14. Copy of Past and Present levelling status  of agency",
    "03.Q.15. Copy of Hr Memos regarding Code of ethics",
    "03.Q.16. Memo/Communication from HR to the employee with low performance/rating",
    "03.Q.17. Minutes of the meeting with employee with low performance rate",
    "03.Q.18. Memo/policy on Biometric system",
    "03.Q.19. Copy of Seminar/Workshops/Training of Faculty, Non-Teaching personnel and Students sponsored through Faculty and staff Development Fund (attached with cerficates)",
    "03.Q.20. Copy  of application  letter of institutional Scholars",
    "03.Q.21. Copy of the filled-up selection and promotion instrument",
    "03.Q.22. Report on interventions they made with regards to employee with low performance rate",
    "03.Q.23. Copy of Individual Development Plan",
    "03.Q.24. Copy of endorsement letter for promotion",
    "03.Q.25. Sample of resignation letter of the above-mentioned program, if any",
    "03.Q.26. Sample copy of signed DTRs of the above-mentioned programs",
    "03.Q.27. List and copy of outputs submitted by the recients of sabbatical leave",
    "03.Q.28. List of faculty and employee with service credits earned",
    "03.Q.29. Updated Personal Data Sheet of newly hired faculty and staff",
    "03.Q.30. Sample credentials of applicants and list of applicants",
    "03.Q.31. Flyhers/posters/print media for open hiring",
    "03.Q.32. Screening committee recommendation",
    "03.Q.33.1. Memos to attend",
    "03.Q.33.2. Program/Invitation",
    "03.Q.33.3. List of participants/Attendance",
    "03.Q.33.4. Pictures",
    "03.Q.33.5. Minutes",
    "03.Q.34. List of retires (Date of retirement)",
    "03.Q.35. Summary of IPCR/OPCR",
    "03.Q.36. Copy of QCE Evaluation",
    "03.Q.37. Copy of certificates/awards like model employee award and CSC awardn",
    "03.Q.38. Copy of appointment (promotion)",
    "03.Q.39.1. Competence",
    "03.Q.39.2. Quality of work",
    "03.Q.39.3 Work ethic",
    "03.Q.39.4. Creative ability and innovativeness",
    "03.Q.39.5. Ability to handle internal and external pressure",
    "03.Q.39.6. Interpersonal relations",
    "03.Q.40.1. To improve performance and delivery of service ",
    "03.Q.40.2. For promotion",
    "03.Q.41. Contract of Auxiliary Personnel",
    "03.Q.42. Plantilla/appointment/recommendation for auxiliary services personnel"
  ],
  "SUPPLY OFFICER": [
    "03.Z.1. Latest PDS, Certificates of attended of the Supply Officer",
    "03.Z.2. Policy on Disposal System",
    "03.Z.3. Composition of Waste Disposal Committee with corresponding duties and responsibilities",
    "03.Z.4. Copy of IRR of RA 9184",
    "03.Z.5. Schedule of procurement",
    "03.Z.6. Copy of Print-out of PHILGEPS postings and account",
    "03.Z.7. Copy of Quotation of Bidders",
    "03.Z.8. Policy on serviceable and unserviceable facilities, materials, and equipment",
    "03.Z.9. Copies on annual inventory report of serviceable and unserviceable facilities, materials, and equipment",
    "03.Z.10. Policy and Annual inventory of serviceable and non-serviceable facilities and equipment",
    "03.Z.11. Communication flow chart",
    "03.Z.12. Picture of storage room for all equipment, supplies and materials purchased (3R)",
    "03.Z.13. Pictures of materials Recovery Facilities (MRF), (3R)",
    "03.Z.14. Accomplishment Report of the Head (3 years back) and JOs (at least 5 per year)",
  ]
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