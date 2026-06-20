// ==========================================
// 1. حذف لودینگ بعد از 3 ثانیه (برای نمایش انیمیشن)
// ==========================================
window.onload = function() {
    setTimeout(function() {
        document.getElementById("loader").style.display = "none";
    }, 3000); 
}

// ==========================================
// 2. هوش مصنوعی بدون نیاز به فیلترشکن و کلید API
// ==========================================
async function askAI() {
    const input = document.getElementById("aiInput").value;
    const responseBox = document.getElementById("aiResponse");

    if(!input) {
        responseBox.innerHTML = "اول سوالت رو بنویس! 💙";
        return;
    }

    responseBox.innerHTML = "🤖 در حال فکر کردن و حل روبیک...";

    try {
        // پرامپت اختصاصی برای اینکه هوش مصنوعی بدونه دستیار روبیک است
        const prompt = `تو یک دستیار هوشمند و مهربان برای یک آکادمی آموزش روبیک هستی. به این سوال به زبان فارسی، کوتاه و صمیمی جواب بده: ${input}`;
        
        // استفاده از یک API آزاد که نیاز به فیلترشکن و کلید ندارد
        const res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`);
        
        if (!res.ok) throw new Error("Network response was not ok");
        
        const data = await res.text();
        responseBox.innerHTML = data;
        
    } catch (error) {
        responseBox.innerHTML = "ارتباط با هوش مصنوعی قطع شد! اینترنت خود را بررسی کنید.";
    }
}

// ==========================================
// 3. چت آنلاین مربی (حالت نمایشی برای زیبایی)
// ==========================================
async function sendMessage() {
    const input = document.getElementById("msgInput");
    const text = input.value;
    
    if(!text) return; // اگر پیام خالی بود کاری نکن

    const box = document.getElementById("messages");
    
    // نمایش پیام شما
    box.innerHTML += `<p style="background:#00c6ff; color:#000; padding:8px; border-radius:5px; margin:5px; text-align:right;">شما: ${text}</p>`;
    input.value = "";
    
    // شبیه‌سازی جواب مربی بعد از 1.5 ثانیه (چون هنوز سرور پیامک وصل نیست)
    setTimeout(() => {
        box.innerHTML += `<p style="background:#222; color:#fff; padding:8px; border-radius:5px; margin:5px; text-align:left;">مربی: پیامت رسید، به زودی جواب میدم 💙</p>`;
        
        // اسکرول خودکار به پایین چت
        box.scrollTop = box.scrollHeight;
    }, 1500);
}
