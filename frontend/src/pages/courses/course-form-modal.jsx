import React from "react";

// تأكد من تمرير aiSearchQuery و setAiSearchQuery من الأب (CoursesPage)
const CourseFormModal = ({
  isOpen,
  onClose,
  onSave,
  formData,
  setFormData,
  trainers,
  isGenerating,
  handleGenerateData,
  aiSearchQuery, // Prop جديد
  setAiSearchQuery, // Prop جديد
}) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  const daysOfWeek = [
    { id: 0, label: "الأحد" },
    { id: 1, label: "الاثنين" },
    { id: 2, label: "الثلاثاء" },
    { id: 3, label: "الأربعاء" },
    { id: 4, label: "الخميس" },
    { id: 5, label: "الجمعة" },
    { id: 6, label: "السبت" },
  ];

  const toggleDay = (dayId) => {
    const currentDays = formData.selectedDays || [];
    if (currentDays.includes(dayId)) {
      setFormData({
        ...formData,
        selectedDays: currentDays.filter((d) => d !== dayId),
      });
    } else {
      setFormData({ ...formData, selectedDays: [...currentDays, dayId] });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">
            {formData.id ? "تعديل الكورس" : "إضافة كورس جديد"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* --- قسم الذكاء الاصطناعي (محدث) --- */}
          {!formData.id && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-blue-800 font-bold mb-3 flex items-center gap-2">
                <span>✨</span> التعبئة الذكية (AI Auto-Fill)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                {/* 1. حقل كلمات البحث */}
                <div className="col-span-2">
                  <label className="block text-sm text-gray-700 mb-1 font-medium">
                    مفاتيح البحث (اسم الدكتور، الوقت، المادة)
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: تراكيب بيانات علاء 10:30"
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    value={aiSearchQuery || ""}
                    onChange={(e) => setAiSearchQuery(e.target.value)}
                  />
                </div>

                {/* 2. زر رفع الملف */}
                <div className="relative">
                  <input
                    type="file"
                    accept=".xlsx, .xls, .csv"
                    onChange={(e) => handleGenerateData(e.target.files[0])}
                    className="hidden"
                    id="ai-file-upload"
                    disabled={isGenerating}
                  />
                  <label
                    htmlFor="ai-file-upload"
                    className={`flex items-center justify-center gap-2 p-2 rounded cursor-pointer transition-colors w-full ${
                      isGenerating
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                    }`}
                  >
                    {isGenerating ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          ></path>
                        </svg>
                        جاري التحليل...
                      </span>
                    ) : (
                      <>
                        <span>📂</span>
                        <span>رفع الجدول (Excel)</span>
                      </>
                    )}
                  </label>
                </div>
              </div>
              <p className="text-xs text-blue-600 mt-2">
                * أدخل اسم الدكتور أو المادة في حقل البحث، ثم اختر ملف الجدول
                لتعبئة الحقول تلقائياً.
              </p>
            </div>
          )}

          {/* باقي حقول الفورم (نفس كودك الأصلي) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Suggested Name */}
            <div>
              <label className="block text-gray-700 mb-2">
                اسم الكورس (المقترح)
              </label>
              <input
                required
                type="text"
                className="w-full p-2 border rounded"
                value={formData.suggestedName}
                onChange={(e) =>
                  setFormData({ ...formData, suggestedName: e.target.value })
                }
              />
            </div>
            {/* Course ID */}
            <div>
              <label className="block text-gray-700 mb-2">
                رقم المادة (ID)
              </label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={formData.courseId}
                onChange={(e) =>
                  setFormData({ ...formData, courseId: e.target.value })
                }
              />
            </div>
            {/* Department */}
            <div>
              <label className="block text-gray-700 mb-2">القسم</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={formData.departmentName}
                onChange={(e) =>
                  setFormData({ ...formData, departmentName: e.target.value })
                }
              />
            </div>
            {/* Trainer */}
            <div>
              <label className="block text-gray-700 mb-2">المدرب</label>
              <select
                className="w-full p-2 border rounded"
                value={formData.trainerId || ""}
                onChange={(e) =>
                  setFormData({ ...formData, trainerId: e.target.value })
                }
              >
                <option value="">اختر مدرباً</option>
                {trainers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.firstName} {t.lastName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Days Selection */}
          <div>
            <label className="block text-gray-700 mb-2">أيام الدورة</label>
            <div className="flex flex-wrap gap-2">
              {daysOfWeek.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => toggleDay(day.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    formData.selectedDays?.includes(day.id)
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>

          {/* Time & Dates */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                وقت البدء
              </label>
              <input
                type="time"
                className="w-full p-2 border rounded"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData({ ...formData, startTime: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                وقت الانتهاء
              </label>
              <input
                type="time"
                className="w-full p-2 border rounded"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData({ ...formData, endTime: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                تاريخ البدء
              </label>
              <input
                type="date"
                className="w-full p-2 border rounded"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                عدد الجلسات
              </label>
              <input
                type="number"
                className="w-full p-2 border rounded"
                value={formData.sessionsCount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sessionsCount: parseInt(e.target.value),
                  })
                }
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              حفظ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseFormModal;
