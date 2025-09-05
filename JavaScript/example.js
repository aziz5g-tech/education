// example.js

function printMaxValue(array) {
    if (!Array.isArray(array) || array.length === 0) {
        console.log("المصفوفة غير صالحة أو فارغة.");
        return;
    }

    const maxValue = Math.max(...array);
    console.log("أكبر قيمة في المصفوفة هي:", maxValue);
}

// مثال على الاستخدام:
const numbers = [10, 45, 3, 99, 27];
printMaxValue(numbers);
