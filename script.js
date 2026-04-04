const sentences = [
    "إلى مَن جعلت حياتي أجمل، كل عام وأنتِ بقلبي وأنا بقلبك.",
    "أنتِ لستِ فقط حبيبتي، أنتِ سعادتي التي بحثت عنها طويلاً.",
    "وجودكِ في حياتي هو الهدية الحقيقية التي أشكر عليها الله.",
    "لقد أحييتِ روحي بوجودكِ، وكأن الحياة بدأت فقط منذ عرفتكِ.",
    "كل ثانية معكِ تعادل عمراً من الفرح، أحبكِ أكثر مما تتخيلين.",
    "بمناسبة ميلادكِ، أتمنى أن أكون أنا دائماً السبب في ابتسامتكِ.",
    "أنتِ النور الذي يضيء عتمة أيامي، والقوة التي أواجه بها العالم.",
    "كلمات الحب كلها لا تكفي لوصف ما أشعر به تجاهكِ يا أميرتي.",
    "في يوم ميلادكِ، وُلدت سعادتي وحكايتي الجميلة التي لن تنتهي.",
    "سأبقى أحبكِ اليوم، وغداً، وإلى الأبد.. ميلاد سعيد يا أغلى إيمان."
];

const icon = document.getElementById('letter-icon');
const modal = document.getElementById('letter-modal');
const display = document.getElementById('typewriter');
const closeBtn = document.getElementById('close-letter-btn');
const giftBox = document.getElementById('gift-box');

// 1. فتح الرسالة
icon.onclick = function() {
    modal.style.visibility = "visible";
    modal.style.opacity = "1";
    startTyping();
};

function startTyping() {
    display.innerHTML = "";
    let sIdx = 0, cIdx = 0;
    function type() {
        if (sIdx < sentences.length) {
            if (cIdx < sentences[sIdx].length) {
                display.innerHTML += sentences[sIdx].charAt(cIdx);
                cIdx++; setTimeout(type, 40);
            } else {
                display.innerHTML += "\n\n"; sIdx++; cIdx = 0; setTimeout(type, 400);
            }
        } else {
            closeBtn.classList.remove('hidden'); // إظهار الزر عند النهاية
        }
    }
    type();
}

// 2. إغلاق الرسالة
function closeLetter() {
    modal.style.visibility = "hidden";
    modal.style.opacity = "0";
    icon.classList.add('hidden');
    giftBox.classList.remove('hidden');
}

// 3. الضغط على الهدية
giftBox.onclick = function() {
    document.getElementById('first-scene').classList.add('hidden');
    document.getElementById('second-scene').classList.remove('hidden');
};

// 4. ضغطات القلب واللغات
let count = 0;
const loves = [
    {t: "I Love You", c: "#00d4ff"},
    {t: "Te Amo", c: "#39ff14"},
    {t: "أحبك", c: "#ffd700"},
    {t: "Je t'aime", c: "#ff00ff"},
    {t: "KANBGHIIIK", c: "#ff0055"}
];

document.getElementById('magic-heart').onclick = function() {
    const wordArea = document.getElementById('love-word');
    if (count < loves.length) {
        wordArea.innerHTML = loves[count].t;
        wordArea.style.color = loves[count].c;
        
        if (loves[count].t === "KANBGHIIIK") {
            wordArea.classList.add('kanbghiik');
            setTimeout(() => {
                document.getElementById('final-book').classList.remove('hidden');
            }, 2500);
        }
        count++;
    }
};

// أنيميشن القلوب
function createMagic() {
    const portal = document.getElementById('magic-portal');
    if(portal) {
        setInterval(() => {
            const item = document.createElement('div');
            item.style.position = 'fixed';
            item.style.left = Math.random() * 100 + 'vw';
            item.style.bottom = '-50px';
            item.style.fontSize = '25px';
            item.innerHTML = ['❤️', '💖', '✨'][Math.floor(Math.random()*3)];
            item.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-110vh) rotate(360deg)',opacity:0}], 5000);
            portal.appendChild(item);
            setTimeout(() => item.remove(), 5000);
        }, 300);
    }
}
setTimeout(createMagic, 2000);
