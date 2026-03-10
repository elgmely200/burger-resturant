<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';

// جلب البيانات مع قيم افتراضية
$name    = $_POST['name'] ?? 'غير محدد';
$phone   = $_POST['phone'] ?? 'غير محدد';
$address = $_POST['address'] ?? 'غير محدد';
$time    = $_POST['time'] ?? 'غير محدد';
$items   = $_POST['items'] ?? 'لا توجد طلبات';
$total   = $_POST['total'] ?? '0';

// تسجيل البيانات للتحقق
error_log("استقبال طلب - الاسم: $name, الهاتف: $phone");

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'elgmely200@gmail.com';
    $mail->Password   = 'camn yvbo guac tsmp';
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom($mail->Username, 'Burger House');
    $mail->addAddress($mail->Username);
    
    // يمكنك إضافة بريد آخر للاستلام
    // $mail->addAddress('another-email@gmail.com');

    $mail->isHTML(true);
    $mail->Subject = "🍔 طلب جديد - $name";
    
    $mail->Body = "
    <div dir='rtl' style='font-family: Arial, sans-serif; padding: 20px;'>
        <h2 style='color: #d35400;'>🍔 طلب جديد من Burger House</h2>
        
        <h3>📋 معلومات العميل:</h3>
        <p><strong>الاسم:</strong> $name</p>
        <p><strong>الهاتف:</strong> <a href='tel:$phone'>$phone</a></p>
        <p><strong>العنوان:</strong> $address</p>
        <p><strong>وقت الاستلام:</strong> $time</p>
        
        <hr style='margin: 20px 0;'>
        
        <h3>🛒 الطلبات:</h3>
        <pre style='background: #f8f9fa; padding: 15px; border-radius: 5px;'>$items</pre>
        
        <hr style='margin: 20px 0;'>
        
        <h3 style='color: #27ae60;'>💰 الإجمالي: $total</h3>
        
        <p style='margin-top: 30px; color: #7f8c8d;'>
            وقت الطلب: " . date("Y-m-d h:i A") . "
        </p>
    </div>
    ";

    // النص العادي للبريد
    $mail->AltBody = "
طلب جديد - Burger House
-------------------
الاسم: $name
الهاتف: $phone
العنوان: $address
الوقت: $time
-------------------
الطلبات:
$items
-------------------
الإجمالي: $total
";

    if($mail->send()){
        echo "✅ تم إرسال الطلب بنجاح! سيتم التواصل مع العميل على الرقم: $phone";
    } else {
        echo "❌ فشل إرسال الطلب";
    }
    
} catch (Exception $e) {
    echo "❌ خطأ في الإرسال: " . $e->getMessage();
}
?>