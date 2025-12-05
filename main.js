function calculateCarbonFootprint() {
    // 1. قراءة القيم المدخلة من المستخدم
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const carKm = parseFloat(document.getElementById('car-km').value) || 0;
    const flights = parseInt(document.getElementById('flights').value) || 0;

    // 2. عوامل الانبعاث (قيم تقديرية مبسطة للكيلوغرام من ثاني أكسيد الكربون)
    // هذه العوامل قد تختلف حسب المنطقة ونوع مصدر الطاقة
    const ELECTRICITY_FACTOR = 0.5; // kg CO2 لكل كيلووات/ساعة (افتراض متوسط)
    const CAR_KM_FACTOR = 0.2;      // kg CO2 لكل كم (افتراض سيارة متوسطة)
    const FLIGHT_SHORT_FACTOR = 150; // kg CO2 لكل رحلة قصيرة (قيمة تقديرية)

    // 3. الحساب السنوي
    // الكهرباء: استهلاك شهري * 12 شهر
    const electricityFootprint = electricity * 12 * ELECTRICITY_FACTOR;
    
    // السيارة: استهلاك أسبوعي * 52 أسبوع
    const carFootprint = carKm * 52 * CAR_KM_FACTOR;
    
    // الطيران: عدد الرحلات * العامل
    const flightFootprint = flights * FLIGHT_SHORT_FACTOR;

    // 4. البصمة الكربونية السنوية الإجمالية (بالكيلوغرام)
    const totalFootprintKg = electricityFootprint + carFootprint + flightFootprint;
    
    // تحويل النتيجة إلى طن (أكثر شيوعاً في تقارير البصمة)
    const totalFootprintTons = (totalFootprintKg / 1000).toFixed(2);

    // 5. عرض النتيجة
    const footprintValueElement = document.getElementById('footprint-value');
    const tipMessageElement = document.getElementById('tip-message');
    const resultBox = document.getElementById('result-box');

    footprintValueElement.textContent = `${totalFootprintTons} طن من ثاني أكسيد الكربون سنوياً.`;

    // 6. تقديم نصيحة تفاعلية بناءً على النتيجة
    let tipMessage = "";
    if (totalFootprintTons < 3) {
        tipMessage = "معدل ممتاز! استمر في تبني العادات الصديقة للبيئة وحاول تشجيع الآخرين.";
    } else if (totalFootprintTons >= 3 && totalFootprintTons < 6) {
        tipMessage = "معدلك جيد، لكن يمكنك تحقيق الأفضل! فكر في استبدال الأجهزة الكهربائية القديمة بأخرى موفرة للطاقة.";
    } else {
        tipMessage = "معدلك مرتفع نسبياً. ننصحك بالتركيز على تقليل استخدام السيارة واستكشاف خيارات الطاقة المتجددة لمنزلك!";
    }
    
    tipMessageElement.textContent = tipMessage;
    
    // إظهار صندوق النتيجة
    resultBox.classList.remove('hidden');
    
    // التمرير (Scroll) إلى صندوق النتيجة
    resultBox.scrollIntoView({ behavior: 'smooth' });
}