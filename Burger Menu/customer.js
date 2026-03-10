// تهيئة حقل الوقت بصيغة 12 ساعة AM/PM
flatpickr(".timepicker", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "h:i K",
    defaultDate: "12:00 PM",
    minuteIncrement: 5
});

document.getElementById("customerForm").addEventListener("submit", function(e){
    e.preventDefault();

    const customer = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        street: document.getElementById("street").value.trim(),
        building: document.getElementById("building").value.trim(),
        floor: document.getElementById("floor").value.trim(),
        time: document.getElementById("time").value.trim()
    };

    // تحقق من رقم الهاتف
    const phoneRegex = /^01[0-9]{9}$/;
    if(!phoneRegex.test(customer.phone)){
        alert("رقم الهاتف غير صحيح. يجب أن يكون 11 رقماً ويبدأ بـ 01");
        return;
    }

    if(!customer.name || !customer.phone || !customer.time){
        alert("يرجى تعبئة الاسم والرقم والوقت");
        return;
    }

    console.log("حفظ بيانات العميل:", customer);
    localStorage.setItem("customer", JSON.stringify(customer));
    window.location.href = "menu.html";
});