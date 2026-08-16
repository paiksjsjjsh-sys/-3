const questions = [
    {
        question: "🌧️ ฝนตกหนักและระยะจาก HC-SR04 ถึงผิวน้ำลดลงเรื่อย ๆ ข้อใดอธิบายสถานการณ์ได้ถูกต้องที่สุด?",
        answers: [
            "ระดับน้ำกำลังสูงขึ้น เพราะผิวน้ำเข้าใกล้เซ็นเซอร์",
            "ระดับน้ำกำลังลดลง",
            "เซ็นเซอร์กำลังวัดอุณหภูมิ",
            "Wi-Fi กำลังทำงานผิดปกติ"
        ],
        correct: 0,
        explanation: "HC-SR04 ตรวจวัดระยะระหว่างเซ็นเซอร์กับผิวน้ำ เมื่อผิวน้ำสูงขึ้น ระยะดังกล่าวจะลดลง"
    },

    {
        question: "🧠 หน้าที่สำคัญของ ESP32 ในระบบนี้คือข้อใด?",
        answers: [
            "ทำหน้าที่สูบน้ำโดยตรง",
            "รับค่าจากเซ็นเซอร์และแปลงเป็นเปอร์เซ็นต์ระดับน้ำ",
            "ทำหน้าที่เป็นถังเก็บน้ำ",
            "ทำหน้าที่เป็นท่อระบายน้ำ"
        ],
        correct: 1,
        explanation: "ESP32 รับค่าระยะจาก HC-SR04 แล้วนำไปแปลงเป็นเปอร์เซ็นต์ระดับน้ำเพื่อประเมินสถานการณ์"
    },

    {
        question: "🟢 หากระบบแสดงระดับน้ำ 20% สถานะใดตรงกับเกณฑ์ของโครงงาน?",
        answers: [
            "น้ำท่วม",
            "เฝ้าระวัง",
            "ปลอดภัย",
            "วิกฤต"
        ],
        correct: 2,
        explanation: "โครงงานกำหนดระดับ 0–25% เป็นระดับปลอดภัย"
    },

    {
        question: "🟡 ระดับน้ำเพิ่มจาก 24% เป็น 27% สิ่งใดเกิดขึ้น?",
        answers: [
            "เปลี่ยนจากน้ำท่วมเป็นปลอดภัย",
            "เปลี่ยนจากปลอดภัยเป็นเฝ้าระวัง",
            "เปลี่ยนจากเฝ้าระวังเป็นน้ำท่วม",
            "ไม่มีการเปลี่ยนสถานะ"
        ],
        correct: 1,
        explanation: "0–25% คือปลอดภัย และ 26–50% คือเฝ้าระวัง ดังนั้น 27% จึงเข้าสู่ระดับเฝ้าระวัง"
    },

    {
        question: "🚨 ถ้าระดับน้ำสูงเกิน 76% ระบบควรตอบสนองอย่างไรตามหลักการทำงานของโครงงาน?",
        answers: [
            "ปิดเซ็นเซอร์",
            "หยุดระบบทั้งหมด",
            "เปลี่ยนไปวัดอุณหภูมิ",
            "เปิด Buzzer และสั่ง Relay ให้เปิดปั๊มน้ำ"
        ],
        correct: 3,
        explanation: "เมื่อระดับน้ำสูงเกิน 76% ระบบจะเปิด Buzzer เพื่อแจ้งเตือนและสั่ง Relay ให้เปิดปั๊มน้ำอัตโนมัติ"
    },

    {
        question: "🔊 ถ้าระดับน้ำ 80% แต่ไม่มีเสียงแจ้งเตือน สิ่งใดควรตรวจสอบเป็นอันดับแรก?",
        answers: [
            "วงจรหรือคำสั่งที่ควบคุม Buzzer",
            "สีของตัวถังปั๊ม",
            "ความยาวของสาย USB",
            "ชื่อโครงงาน"
        ],
        correct: 0,
        explanation: "ระดับ 80% เข้าเงื่อนไขแจ้งเตือน จึงควรตรวจสอบ Buzzer และคำสั่งควบคุมก่อน"
    },

    {
        question: "⚙️ ถ้า ESP32 ประมวลผลว่าต้องเปิดปั๊ม อุปกรณ์ใดทำหน้าที่เป็นตัวกลางควบคุมวงจรปั๊ม?",
        answers: [
            "HC-SR04",
            "Relay Module",
            "Water Flow Sensor",
            "Wi-Fi Router"
        ],
        correct: 1,
        explanation: "Relay Module ทำหน้าที่เป็นสวิตช์ควบคุมการเปิด–ปิดวงจรปั๊ม"
    },

    {
        question: "💧 หลังจากระบบสั่งเปิดปั๊ม ผู้พัฒนาต้องการตรวจสอบว่าน้ำไหลจริงหรือไม่ ควรใช้ข้อมูลจากอะไร?",
        answers: [
            "Buzzer",
            "LED",
            "Water Flow Sensor",
            "Wi-Fi Router"
        ],
        correct: 2,
        explanation: "Water Flow Sensor ใช้ตรวจสอบการไหลของน้ำ"
    },

    {
        question: "🌊 ระดับน้ำเพิ่มขึ้น 30%, 42%, 55%, 68%, 74% ตามลำดับ ข้อมูลนี้บอกอะไรได้ดีที่สุด?",
        answers: [
            "ระดับน้ำมีแนวโน้มเพิ่มขึ้น",
            "ระดับน้ำคงที่",
            "เซ็นเซอร์ไม่ทำงาน",
            "Wi-Fi ถูกตัด"
        ],
        correct: 0,
        explanation: "ค่าที่เพิ่มขึ้นต่อเนื่องแสดงแนวโน้มว่าระดับน้ำกำลังสูงขึ้น"
    },

    {
        question: "📡 ระบบตรวจวัดระดับน้ำได้ แต่ไม่สามารถส่งข้อมูลไปยังระบบออนไลน์ สิ่งใดควรตรวจสอบ?",
        answers: [
            "ท่อของปั๊ม",
            "สี LED",
            "การเชื่อมต่อ Wi-Fi และระบบออนไลน์",
            "ความดังของ Buzzer"
        ],
        correct: 2,
        explanation: "การส่งข้อมูลออนไลน์จำเป็นต้องอาศัยการเชื่อมต่อเครือข่ายและบริการออนไลน์"
    },

    {
        question: "☁️ หากต้องการเก็บข้อมูลระดับน้ำย้อนหลังเพื่อนำมาดูสถิติ ควรใช้ส่วนใดของระบบ?",
        answers: [
            "Cloud",
            "Relay",
            "Buzzer",
            "HC-SR04 เพียงอย่างเดียว"
        ],
        correct: 0,
        explanation: "Cloud สามารถใช้จัดเก็บข้อมูลและดูข้อมูลย้อนหลังได้"
    },

    {
        question: "📱 หากต้องการให้ผู้ใช้ตรวจสอบสถานะน้ำจากระยะไกล แนวทางใดตรงกับแนวคิดของโครงงาน?",
        answers: [
            "เปลี่ยนปั๊มให้ใหญ่ขึ้น",
            "เชื่อมต่อระบบ IoT เพื่อส่งข้อมูลไปยังแอปหรือระบบออนไลน์",
            "ถอดเซ็นเซอร์ออก",
            "เพิ่มความดังของ Buzzer"
        ],
        correct: 1,
        explanation: "โครงงานเสนอการต่อยอด IoT เพื่อส่งข้อมูลขึ้น Cloud หรือแจ้งเตือนผ่าน LINE/Blynk"
    },

    {
        question: "🤖 ข้อมูลใดเหมาะสำหรับนำไปให้ AI วิเคราะห์แนวโน้มน้ำท่วม?",
        answers: [
            "สีของกล่องวงจร",
            "ชื่อผู้จัดทำ",
            "ระดับน้ำ ปริมาณฝน เวลา และข้อมูลในอดีต",
            "สีของสายไฟ"
        ],
        correct: 2,
        explanation: "เอกสารระบุข้อมูลระดับน้ำ ปริมาณฝน เวลาที่ฝนตก และข้อมูลในอดีตเป็นข้อมูลที่ใช้เรียนรู้สำหรับ AI"
    },

    {
        question: "🧠 หาก AI วิเคราะห์ข้อมูลแล้วคาดการณ์ว่าอีก 15–30 นาทีระดับน้ำจะถึงจุดเสี่ยง ระบบสามารถใช้ข้อมูลนี้เพื่ออะไร?",
        answers: [
            "แจ้งเตือนและเตรียมการรับมือก่อนสถานการณ์รุนแรง",
            "ทำให้ฝนหยุดตก",
            "เปลี่ยน HC-SR04 เป็น Relay",
            "ปิดระบบทั้งหมด"
        ],
        correct: 0,
        explanation: "เอกสารระบุว่า AI สามารถคาดการณ์ระดับน้ำล่วงหน้า 15–30 นาทีเพื่อช่วยเตรียมการรับมือ"
    },

    {
        question: "⚠️ หากไฟฟ้าดับ ข้อใดเป็นข้อจำกัดที่สอดคล้องกับโครงงาน?",
        answers: [
            "ระบบจะสูบน้ำเร็วขึ้น",
            "ระบบอาจไม่สามารถทำงานได้ตามปกติ",
            "AI จะทำงานเร็วขึ้น",
            "Wi-Fi จะมีความแรงเพิ่มขึ้น"
        ],
        correct: 1,
        explanation: "เอกสารระบุว่าระบบจำเป็นต้องมีไฟฟ้าเพื่อให้ทำงานได้เต็มประสิทธิภาพ"
    },

    {
        question: "📶 หากอินเทอร์เน็ตขัดข้อง ผลกระทบใดสอดคล้องกับข้อจำกัดของระบบ?",
        answers: [
            "ปั๊มจะกลายเป็นเซ็นเซอร์",
            "HC-SR04 จะหยุดวัดทันทีเสมอ",
            "ระบบแจ้งเตือนออนไลน์อาจใช้งานไม่ได้",
            "ระดับน้ำจะลดลงเอง"
        ],
        correct: 2,
        explanation: "เอกสารระบุว่าหากอินเทอร์เน็ตขัดข้อง ระบบแจ้งเตือนออนไลน์อาจใช้งานไม่ได้"
    },

    {
        question: "🔍 ถ้าค่าจากเซ็นเซอร์ไม่แม่นยำ สิ่งใดมีผลต่อความแม่นยำตามเอกสาร?",
        answers: [
            "การติดตั้งและคุณภาพของเซ็นเซอร์",
            "สีของหน้าเว็บไซต์",
            "จำนวนปุ่มในเกม",
            "ชื่อ Wi-Fi อย่างเดียว"
        ],
        correct: 0,
        explanation: "ความแม่นยำขึ้นอยู่กับการติดตั้งและคุณภาพของเซ็นเซอร์"
    },

    {
        question: "🛠️ หากต้องการรักษาความแม่นยำของเซ็นเซอร์ ควรทำอย่างไร?",
        answers: [
            "เพิ่มเสียง Buzzer",
            "เปลี่ยนสี LED",
            "ดูแลและทำความสะอาดเซ็นเซอร์เป็นประจำ",
            "ปิดระบบเมื่อฝนตก"
        ],
        correct: 2,
        explanation: "เอกสารระบุว่าเซ็นเซอร์ต้องได้รับการดูแลรักษาและทำความสะอาดเป็นประจำ"
    },

    {
        question: "🚨 ระดับน้ำอยู่ที่ 74% และเพิ่มขึ้นอย่างรวดเร็ว ข้อใดเป็นการตัดสินใจที่เหมาะสมที่สุด?",
        answers: [
            "ถือว่าปลอดภัยและหยุดติดตาม",
            "ติดตามสถานการณ์อย่างใกล้ชิด เพราะกำลังเข้าใกล้เกณฑ์น้ำท่วม",
            "ปิดระบบทันที",
            "ถอด HC-SR04 ออก"
        ],
        correct: 1,
        explanation: "74% ยังไม่เกิน 76% แต่ใกล้ถึงเกณฑ์น้ำท่วม จึงควรติดตามสถานการณ์อย่างใกล้ชิด"
    },

    {
        question: "📊 ถ้าต้องการนำข้อมูลหลายวันมาเปรียบเทียบเพื่อหาช่วงที่น้ำมีแนวโน้มสูงขึ้น ควรทำอะไร?",
        answers: [
            "วิเคราะห์ข้อมูลย้อนหลัง",
            "ลบข้อมูลเก่า",
            "ปิด Cloud",
            "เปลี่ยน Relay"
        ],
        correct: 0,
        explanation: "ข้อมูลย้อนหลังสามารถใช้วิเคราะห์แนวโน้มและรูปแบบของระดับน้ำได้"
    },

    {
        question: "🌧️ ถ้าต้องการเพิ่มความสามารถในการคาดการณ์น้ำท่วมตามข้อเสนอการพัฒนาของโครงงาน ควรเพิ่มอะไร?",
        answers: [
            "ลำโพงขนาดใหญ่",
            "เซ็นเซอร์วัดปริมาณฝน",
            "สาย USB เพิ่ม",
            "LED เพิ่มจำนวนมาก"
        ],
        correct: 1,
        explanation: "ข้อเสนอการพัฒนาระบุการเพิ่มเซ็นเซอร์วัดปริมาณฝนเพื่อช่วยคาดการณ์น้ำท่วม"
    },

    {
        question: "📱 หากพัฒนาต่อให้มีแอปบนมือถือ เป้าหมายสำคัญตามเอกสารคืออะไร?",
        answers: [
            "ใช้แทนปั๊มน้ำ",
            "ทำให้ HC-SR04 ไม่ต้องใช้ไฟ",
            "ตรวจสอบสถานะและรับการแจ้งเตือนแบบเรียลไทม์",
            "ใช้แทน Relay"
        ],
        correct: 2,
        explanation: "เอกสารเสนอการพัฒนาแอปมือถือสำหรับตรวจสอบสถานะและรับการแจ้งเตือนแบบเรียลไทม์"
    },

    {
        question: "☁️ การเชื่อมต่อ Cloud มีประโยชน์อย่างไรกับระบบนี้?",
        answers: [
            "ช่วยเก็บข้อมูลและดูสถิติย้อนหลัง",
            "ช่วยทำให้ปั๊มไม่ต้องใช้ไฟฟ้า",
            "ช่วยวัดระยะโดยตรงแทน HC-SR04",
            "ช่วยเปลี่ยนระดับน้ำ"
        ],
        correct: 0,
        explanation: "Cloud ใช้เก็บข้อมูลและดูสถิติย้อนหลังได้"
    },

    {
        question: "🏙️ หากขยายระบบไปใช้ในหลายพื้นที่พร้อมกัน แนวคิดใดตรงกับการต่อยอดที่ระบุไว้?",
        answers: [
            "Smart City",
            "Offline Game",
            "เครื่องเล่นเพลง",
            "ระบบไฟบ้านธรรมดา"
        ],
        correct: 0,
        explanation: "เอกสารระบุว่าสามารถขยายการใช้งานสู่ชุมชนหรือ Smart City ได้"
    },

    {
        question: "🔄 หากระบบต้องการลดการใช้แรงงานคนในการตรวจสอบระดับน้ำ วิธีใดตรงกับจุดเด่นของโครงงาน?",
        answers: [
            "ให้คนตรวจระดับน้ำทุกนาที",
            "ใช้ระบบตรวจวัดและควบคุมปั๊มอัตโนมัติ",
            "ปิดเซ็นเซอร์",
            "ใช้เฉพาะป้ายเตือน"
        ],
        correct: 1,
        explanation: "ระบบอัตโนมัติช่วยลดการใช้แรงงานคนในการตรวจสอบและตอบสนองต่อระดับน้ำ"
    },

    {
        question: "⚡ หากระบบวัดระดับน้ำได้สูงและต้องการลดความเสี่ยงจากน้ำท่วมโดยไม่ต้องรอผู้ใช้งานสั่งงาน ระบบควรใช้ความสามารถใด?",
        answers: [
            "การควบคุมปั๊มอัตโนมัติ",
            "การเปลี่ยนสีสายไฟ",
            "การปิด Wi-Fi",
            "การหยุดอ่านค่าจากเซ็นเซอร์"
        ],
        correct: 0,
        explanation: "จุดเด่นของระบบคือสามารถควบคุมปั๊มน้ำอัตโนมัติตามระดับน้ำ"
    },

    {
        question: "🧩 ถ้าระดับน้ำถูกตรวจวัดได้ แต่ระบบไม่แสดงสถานะผ่าน LED ปัญหาน่าจะอยู่ในส่วนใด?",
        answers: [
            "ระบบแสดงผลหรือคำสั่งควบคุม LED",
            "ถังเก็บน้ำอย่างเดียว",
            "ท่อระบายน้ำอย่างเดียว",
            "Cloud เท่านั้น"
        ],
        correct: 0,
        explanation: "เอกสารระบุว่า LED ใช้แสดงสถานะระดับน้ำ ดังนั้นควรตรวจสอบส่วนแสดงผลและคำสั่งควบคุม"
    },

    {
        question: "🎯 ข้อใดอธิบายแนวคิดการทำงานของระบบได้ครบที่สุด?",
        answers: [
            "ตรวจวัดระดับน้ำ → ประเมินสถานการณ์ → แจ้งเตือน → ควบคุมปั๊ม",
            "เปิดปั๊มตลอดเวลาโดยไม่สนใจข้อมูล",
            "รอให้น้ำท่วมก่อนแล้วจึงติดตั้งเซ็นเซอร์",
            "ใช้ Buzzer เพียงอย่างเดียว"
        ],
        correct: 0,
        explanation: "ระบบทำงานโดยตรวจวัดระดับน้ำ ประเมินสถานการณ์ แจ้งเตือน และควบคุมปั๊มตามเงื่อนไข"
    },

    {
        question: "🏆 หากต้องเลือกคุณสมบัติที่สำคัญที่สุดของระบบสำหรับใช้จริง ข้อใดเหมาะสมที่สุด?",
        answers: [
            "มีเอฟเฟกต์สวยงาม",
            "มีเสียง Buzzer ดังที่สุด",
            "มีความแม่นยำ ตอบสนองรวดเร็ว และทำงานได้อย่างน่าเชื่อถือ",
            "มีจำนวนปุ่มมากที่สุด"
        ],
        correct: 2,
        explanation: "ระบบที่ใช้จัดการน้ำท่วมควรให้ความสำคัญกับความแม่นยำ การตอบสนอง และความน่าเชื่อถือ"
    }
];


// ======================================================
// ตัวแปรเกม
// ======================================================

let currentQuestion = 0;
let score = 0;
let lives = 3;
let answerHistory = [];


// ======================================================
// ฟังก์ชันสุ่ม Array
// ======================================================

function shuffleArray(array) {
    const newArray = [...array];

    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [newArray[i], newArray[j]] =
        [newArray[j], newArray[i]];
    }

    return newArray;
}


// ======================================================
// เริ่มเกม
// ======================================================

function startGame() {

    currentQuestion = 0;
    score = 0;
    lives = 3;
    answerHistory = [];

    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";

    showQuestion();
}


// ======================================================
// แสดงคำถาม
// ======================================================

function showQuestion() {

    const originalQuestion = questions[currentQuestion];

    // สร้างตัวเลือกพร้อมบอกว่าอันไหนคือคำตอบจริง
    let answerData = originalQuestion.answers.map(function(answer, index) {
        return {
            text: answer,
            correct: index === originalQuestion.correct
        };
    });

    // สุ่มตำแหน่งตัวเลือก
    answerData = shuffleArray(answerData);

    // เก็บข้อมูลของข้อปัจจุบันหลังสุ่ม
    window.currentAnswerData = answerData;

    document.getElementById("question").textContent =
        originalQuestion.question;

    document.getElementById("question-number").textContent =
        currentQuestion + 1;

    document.getElementById("score").textContent =
        score;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

    updateLives();

    const answersContainer =
        document.getElementById("answers");

    answersContainer.innerHTML = "";

    answerData.forEach(function(answer, index) {

        const button =
            document.createElement("button");

        button.className =
            "answer-button";

        button.textContent =
            String.fromCharCode(65 + index) +
            ". " +
            answer.text;

        button.onclick = function() {
            checkAnswer(index);
        };

        answersContainer.appendChild(button);
    });
}


// ======================================================
// ตรวจคำตอบ + เอฟเฟกต์ตอบถูก / ผิด
// ======================================================

function checkAnswer(selectedIndex) {

    const question =
        questions[currentQuestion];

    const selectedAnswer =
        window.currentAnswerData[selectedIndex];

    const isCorrect =
        selectedAnswer.correct;

    const buttons =
        document.querySelectorAll(".answer-button");

    // ป้องกันการกดซ้ำ
    buttons.forEach(function(button) {
        button.disabled = true;
    });


    // ปุ่มที่ผู้เล่นเลือก
    const selectedButton =
        buttons[selectedIndex];


    // หาคำตอบจริง
    const correctAnswer =
        window.currentAnswerData.find(function(answer) {
            return answer.correct;
        });


    // บันทึกประวัติ
    answerHistory.push({

        question:
            question.question,

        selected:
            selectedAnswer.text,

        correct:
            correctAnswer.text,

        isCorrect:
            isCorrect,

        explanation:
            question.explanation
    });


    // ==================================================
    // ✅ ตอบถูก
    // ==================================================

    if (isCorrect) {

        // เพิ่มคะแนน
        score += 100;


        // ทำปุ่มเป็นสีเขียว
        selectedButton.classList.add(
            "answer-correct"
        );


        // เอฟเฟกต์หน้าจอ
        document.body.classList.add(
            "correct-flash"
        );


        // ลบเอฟเฟกต์หลังจบ
        setTimeout(function() {

            document.body.classList.remove(
                "correct-flash"
            );

        }, 500);


        // แสดง +100 ลอยขึ้น
        showFloatingScore();


        // แสดงผลเดิมของเกม
        showResult(true);

    }


    // ==================================================
    // ❌ ตอบผิด
    // ==================================================

    else {

        // ลดชีวิต
        if (lives > 0) {

            lives--;

        }


        updateLives();


        // ปุ่มที่เลือกเป็นสีแดง
        selectedButton.classList.add(
            "answer-wrong"
        );


        // หาและไฮไลต์คำตอบที่ถูก
        buttons.forEach(function(button, index) {

            if (
                window.currentAnswerData[index].correct
            ) {

                button.classList.add(
                    "answer-correct"
                );

            }

        });


        // หน้าจอสั่น
        document.body.classList.add(
            "wrong-shake"
        );


        setTimeout(function() {

            document.body.classList.remove(
                "wrong-shake"
            );

        }, 550);


        // แสดงผลเดิมของเกม
        showResult(false);

    }
}


// ======================================================
// ⭐ คะแนนลอย
// ======================================================

function showFloatingScore() {

    const scoreEffect =
        document.createElement("div");

    scoreEffect.className =
        "floating-score";

    scoreEffect.textContent =
        "+100 ⭐";


    document.body.appendChild(
        scoreEffect
    );


    setTimeout(function() {

        scoreEffect.remove();

    }, 1200);
}


// ======================================================
// แสดงผลตอบถูก / ผิด
// ======================================================

function showResult(isCorrect) {

    const overlay =
        document.getElementById("result-overlay");

    const icon =
        document.getElementById("result-icon");

    const title =
        document.getElementById("result-title");

    const points =
        document.getElementById("result-points");

    const message =
        document.getElementById("result-message");

    const explanation =
        document.getElementById("explanation");


    if (isCorrect) {

        icon.textContent = "🎉";

        title.textContent =
            "CORRECT!";

        points.textContent =
            "+100 ⭐";

        message.textContent =
            "ตอบถูก! วิเคราะห์สถานการณ์ได้เยี่ยมมาก";

        explanation.style.display =
            "none";

    } else {

        const question =
            questions[currentQuestion];

        icon.textContent =
            "❌";

        title.textContent =
            "WRONG!";

        points.textContent =
            "-1 ❤️";

        message.textContent =
            "ยังไม่ถูก ลองจำเหตุผลของข้อนี้ไว้";

        explanation.style.display =
            "block";

        explanation.innerHTML =
            "<strong>เฉลย:</strong><br>" +
            window.currentAnswerData.find(function(answer) {
                return answer.correct;
            }).text +
            "<br><br>" +
            "<strong>เหตุผล:</strong><br>" +
            question.explanation;
    }

    overlay.style.display =
        "flex";
}


// ======================================================
// ไปข้อถัดไป
// ======================================================

function nextQuestion() {

    document.getElementById(
        "result-overlay"
    ).style.display = "none";

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        endGame();

        return;
    }

    showQuestion();
}


// ======================================================
// อัปเดตหัวใจ
// ======================================================

function updateLives() {

    let hearts = "";

    for (let i = 0; i < lives; i++) {
        hearts += "❤️ ";
    }

    if (lives === 0) {
        hearts = "💔";
    }

    document.getElementById("lives").textContent =
        hearts;
}


// ======================================================
// จบเกม + คำนวณแรงค์
// ======================================================

function endGame() {

    document.getElementById(
        "quiz-screen"
    ).style.display = "none";

    document.getElementById(
        "end-screen"
    ).style.display = "block";


    // แสดงคะแนน
    document.getElementById(
        "final-score"
    ).textContent = score;


    // คะแนนเต็ม
    const totalScore =
        questions.length * 100;


    // คำนวณเปอร์เซ็นต์
    const percent =
        (score / totalScore) * 100;


    // ==================================================
    // 🏆 ระบบแรงค์
    // ==================================================

    let rank = "";


    if (percent >= 90) {

        rank =
            "👑 เทพอมฤต";

    }

    else if (percent >= 75) {

        rank =
            "⚔️ เทพสงคราม";

    }

    else {

        rank =
            "💎 อีปิก";

    }


    // แสดงแรงค์
    document.getElementById(
        "result-rank"
    ).textContent = rank;
}


// ======================================================
// แสดงเฉลยรวม
// ======================================================

function showAnswers() {

    document.getElementById(
        "end-screen"
    ).style.display = "none";

    document.getElementById(
        "answer-summary"
    ).style.display = "block";


    const list =
        document.getElementById("answer-list");

    list.innerHTML = "";


    answerHistory.forEach(function(item, index) {

        const div =
            document.createElement("div");

        div.className =
            item.isCorrect
                ? "answer-item correct"
                : "answer-item wrong";


        div.innerHTML =
            "<strong>ข้อ " +
            (index + 1) +
            "</strong><br><br>" +

            item.question +

            "<br><br>" +

            "คำตอบของคุณ: " +
            item.selected +

            "<br>" +

            "เฉลย: " +
            item.correct;


        if (!item.isCorrect) {

            div.innerHTML +=
                "<br><br>💡 " +
                item.explanation;
        }


        list.appendChild(div);
    });
}