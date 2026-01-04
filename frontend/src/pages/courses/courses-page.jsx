import React, { useState } from 'react';
import { useCoursesLogic } from '../hooks/use-courses-logic'; // تأكد من مسار الـ hook
import CourseToolbar from '../components/course-toolbar';
import CourseCard from '../components/course-card';
import CourseFormModal from '../components/course-form-modal';
import './courses-page.css'; 

const CoursesPage = ({ trainers = [] }) => {
  // 1. استدعاء المنطق (Logic) من الـ Hook
  const {
    courses,
    formData,
    setFormData,
    addCourse,
    updateCourse,
    deleteCourse,
    handleGenerateData, // دالة AI لقراءة الإكسل
    isGenerating,       // حالة التحميل
    aiSearchQuery,      // نص البحث الخاص بالـ AI (جديد)
    setAiSearchQuery    // دالة تعديل نص البحث (جديد)
  } = useCoursesLogic([], trainers);

  // 2. State محلي للتحكم بظهور المودال والبحث العادي في الصفحة
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // بحث الفلترة في الصفحة (غير بحث الـ AI)

  // --- Handlers (دوال التحكم) ---

  // عند الضغط على زر "إضافة كورس جديد"
  const handleAddClick = () => {
    setFormData({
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
    setAiSearchQuery(""); // تصفير بحث الـ AI عند فتح مودال جديد
    setIsModalOpen(true);
  };

  // عند الضغط على زر "تعديل" في الكارت
  const handleEditClick = (course) => {
    setFormData(course);
    setAiSearchQuery(""); // لا نحتاج بحث AI عند التعديل اليدوي
    setIsModalOpen(true);
  };

  // عند الضغط على زر "حفظ" داخل المودال
  const handleSaveCourse = () => {
    if (formData.id) {
      updateCourse(formData);
    } else {
      addCourse({ ...formData, id: Date.now().toString() }); // إنشاء ID بسيط
    }
    setIsModalOpen(false);
  };

  // فلترة الكورسات المعروضة بناءً على بحث التولبار
  const filteredCourses = courses.filter((course) =>
    course.suggestedName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.courseId.includes(searchTerm)
  );

  return (
    <div className="courses-page p-6 bg-gray-50 min-h-screen" dir="rtl">
      
      {/* 1. الشريط العلوي (بحث + زر إضافة) */}
      <CourseToolbar
        onAddClick={handleAddClick}
        onSearch={setSearchTerm} // نمرر دالة تحديث بحث الصفحة
      />

      {/* 2. شبكة عرض الكورسات */}
      <div className="courses-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              trainers={trainers} // نمرر المدربين لعرض اسم المدرب بدلاً من الـ ID
              onEdit={() => handleEditClick(course)}
              onDelete={() => deleteCourse(course.id)}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            <p>لا توجد كورسات مطابقة للبحث.</p>
          </div>
        )}
      </div>

      {/* 3. نافذة الإضافة/التعديل (Modal) */}
      <CourseFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCourse}
        formData={formData}
        setFormData={setFormData}
        trainers={trainers}
        
        // خصائص الـ AI الجديدة (هنا الربط المهم) 👇
        isGenerating={isGenerating}
        handleGenerateData={handleGenerateData}
        aiSearchQuery={aiSearchQuery}
        setAiSearchQuery={setAiSearchQuery}
      />
    </div>
  );
};

export default CoursesPage;