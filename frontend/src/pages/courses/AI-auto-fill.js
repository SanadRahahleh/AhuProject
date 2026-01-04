import { callGemini } from "../gemini-client"; // تأكد أن المسار صحيح لملفك

export const generateCourseData = async (userQuery, trainers, coursesDataset = []) => {
  
  // 1. تحويل قائمة المدربين لنص يمكن للموديل قراءته
  const trainersList = trainers
    .map((t) => `ID: "${t.id}", Name: "${t.firstName} ${t.lastName}"`)
    .join(" | ");

  const todayDate = new Date().toISOString().split('T')[0];

  // 2. أخذ عينة من البيانات (أول 200 سطر لضمان السرعة وعدم تجاوز الحد)
  // إذا كان الملف صغيراً سيرسله كاملاً
  const datasetString = JSON.stringify(coursesDataset.slice(0, 200)); 

  // 3. بناء البرومبت (Prompt) المحدث
  const prompt = `
    You are an Intelligent Data Mapper.
    
    ### TASK:
    Find the **SINGLE BEST MATCHING ROW** in the provided "Dataset" that matches the "User Query".
    Then map that row's data to the required JSON schema.

    ### INPUTS:
    1. **User Query:** "${userQuery}" (Look for Instructor Name, Course Name, or Time).
    2. **Trainers List:** [ ${trainersList} ]
    3. **Dataset (Excel Rows):** ${datasetString}

    ### RULES:
    - **Fuzzy Matching:** Match names even if spelled differently (e.g. "Bahaa" vs "بهاء").
    - **Context:** If the user query has a specific time (e.g. 10:00), prioritize the row with that time.
    - **Instructor ID:** Find the instructor name in the Excel row, match it with "Trainers List", and return their UUID.

    ### OUTPUT JSON (Strict):
    {
      "suggestedName": "string (Course Name from Excel)",
      "courseId": "string (Course ID/Code from Excel)",
      "departmentName": "string (Infer from course name)",
      "level": "Beginner/Intermediate/Advanced",
      "totalHours": 48,
      "sessionsCount": 16,
      "startDate": "${todayDate}",
      "endDate": "",
      "startTime": "HH:MM (24h format)",
      "endTime": "HH:MM (24h format)",
      "selectedDays": [number] (0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat),
      "trainerId": "string (UUID from Trainers List, or null)",
      "description": "string (Brief summary in Arabic)"
    }
  `;

  console.log("🔍 AI Processing Excel Data...");
  return await callGemini(prompt, null, 0);
};