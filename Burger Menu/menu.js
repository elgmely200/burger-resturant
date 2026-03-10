let cart = [];

function addToCart(name, price){
    let existing = cart.find(item=>item.name===name);
    if(existing) existing.qty+=1;
    else cart.push({name, price, qty:1});
    renderCart();
}

function removeItem(index){
    cart.splice(index,1);
    renderCart();
}

function renderCart(){
    const cartDiv = document.getElementById("cartItems");
    if (!cartDiv) {
        console.error("عنصر cartItems غير موجود!");
        return;
    }
    
    cartDiv.innerHTML="";
    let total=0;

    if(cart.length===0){
        cartDiv.innerHTML="السلة فارغة";
        document.getElementById("cartTotal").innerText="الإجمالي: 0 EGP";
        return;
    }

    cart.forEach((item,index)=>{
        let sub=item.price*item.qty;
        total+=sub;
        cartDiv.innerHTML+=`
            <p>
                ${item.name} - ${item.price} EGP ×
                <input type="number" min="1" value="${item.qty}" data-index="${index}" class="qtyInput" style="width:45px;">
                <button onclick="removeItem(${index})" style="background:red;color:white;border:none;border-radius:5px;padding:2px 6px;">X</button>
                = ${sub} EGP
            </p>`;
    });

    document.getElementById("cartTotal").innerText="الإجمالي: "+total+" EGP";

    document.querySelectorAll(".qtyInput").forEach(input=>{
        input.addEventListener("change",function(){
            const idx=this.dataset.index;
            let val=parseInt(this.value);
            if(val<1) val=1;
            cart[idx].qty=val;
            renderCart();
        });
    });
}

// إرسال البيانات للـ PHP
function sendInvoiceEmail(){
    const customer = JSON.parse(localStorage.getItem("customer"));
    
    if(!customer){
        alert("يرجى إدخال بيانات العميل أولاً");
        window.location.href = "customer.html";
        return;
    }

    if(!customer.phone || customer.phone.trim() === ""){
        alert("رقم الهاتف غير موجود. الرجاء إدخال بيانات العميل من جديد");
        window.location.href = "customer.html";
        return;
    }

    if(cart.length === 0){
        alert("السلة فارغة");
        return;
    }

    let itemsText = "";
    let total = 0;
    
    cart.forEach(item => {
        let sub = item.price * item.qty;
        total += sub;
        itemsText += `- ${item.name} × ${item.qty} = ${sub} EGP\n`;
    });

    const fullAddress = `${customer.address}, ${customer.street}, عمارة ${customer.building}, الدور ${customer.floor}`;

    const formData = new FormData();
    formData.append("name", customer.name);
    formData.append("phone", customer.phone);
    formData.append("address", fullAddress);
    formData.append("time", customer.time);
    formData.append("items", itemsText);
    formData.append("total", total + " EGP");

    fetch("send.php", { 
        method: "POST", 
        body: formData 
    })
    .then(res => res.text())
    .then(msg => {
        console.log(msg);
        showModal();     // تشغيل نافذة النجاح
        cart = [];
        renderCart();
    })
    .catch(err => {
        console.error("خطأ:", err);
        alert("❌ حدث خطأ في الإرسال");
    });
}

// تهيئة الصفحة
document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll(".item button").forEach(btn => {
        btn.addEventListener("click", function() {
            const item = this.parentElement;
            const name = item.querySelector("h3").innerText;
            const priceText = item.querySelector("span").innerText;
            const price = parseInt(priceText.replace(/[^0-9]/g, ""));
            addToCart(name, price);
        });
    });
    
    const sendBtn = document.querySelector(".cart-box button");
    if (sendBtn) {
        sendBtn.addEventListener("click", sendInvoiceEmail);
    }
});
