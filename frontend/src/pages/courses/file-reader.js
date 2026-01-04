import * as XLSX from "xlsx";

// الدالة القديمة (للإبقاء على التوافق)
export const readFileAsText = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target.result);
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};

// الدالة الجديدة: قراءة Excel/CSV وتحويله لـ JSON
export const parseExcelToJson = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // قراءة الورقة الأولى فقط
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // تحويل البيانات لـ JSON مع الحفاظ على الحقول الفارغة
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
        
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};