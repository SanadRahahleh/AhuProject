import { useState } from 'react';
import { generateCourseData } from '../services/AI-auto-fill'; // تأكد من المسار
import { parseExcelToJson } from '../utils/file-reader';     // تأكد من المسار

export const useCoursesLogic = (initialCourses = [], trainers = []) => {
  const [courses, setCourses] = useState(initialCourses);
  const [formData, setFormData] = useState({
    suggestedName: "",
    courseId: "",
    departmentName: "",
    level: "Beginner",
    totalHours: 48,
    sessionsCount: 16,
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    selectedDays: [],
    trainerId: "",
    description: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  // State جديدة لتخزين نص البحث الذي يدخله المستخدم
  const [aiSearchQuery, setAiSearchQuery] = useState("");

  // ... (دوال addCourse, updateCourse, deleteCourse القديمة تبقى كما هي) ...
  const addCourse = (course) => { setCourses([...courses, course]); };
  const updateCourse = (updatedCourse) => {
    setCourses(courses.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };
  const deleteCourse = (id) => { setCourses(courses.filter(c => c.id !== id)); };

  // --- الدالة المحدثة: التعامل مع ملف الإكسل ---
  const handleGenerateData = async (file) => {
    if (!file) return;
    
    // التحقق من أن المستخدم أدخل كلمات مفتاحية
    if (!aiSearchQuery || aiSearchQuery.trim() === "") {
      alert("⚠️ الرجاء كتابة مفاتيح البحث (اسم الدكتور، الوقت) قبل اختيار الملف.");
      return; // نوقف التنفيذ حتى لا نرسل طلباً فارغاً
    }

    setIsGenerating(true);
    try {
      console.log("📂 Reading Excel file...");
      const coursesDataset = await parseExcelToJson(file); // قراءة الملف

      console.log("🤖 Sending to Gemini...");
      const aiResponse = await generateCourseData(aiSearchQuery, trainers, coursesDataset);

      if (aiResponse.error) {
        alert("❌ فشل التحليل: " + aiResponse.error);
      } else {
        console.log("✅ AI Data:", aiResponse);
        setFormData((prev) => ({
          ...prev,
          ...aiResponse,
          // ضمان تنسيق البيانات
          startDate: aiResponse.startDate || prev.startDate,
          startTime: aiResponse.startTime || prev.startTime,
          endTime: aiResponse.endTime || prev.endTime,
        }));
      }
    } catch (error) {
      console.error("Error generating course data:", error);
      alert("حدث خطأ أثناء معالجة الملف. تأكد أنه ملف Excel صالح.");
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    courses,
    formData,
    setFormData,
    addCourse,
    updateCourse,
    deleteCourse,
    handleGenerateData,
    isGenerating,
    aiSearchQuery,      // تصدير
    setAiSearchQuery,   // تصدير
  };
};