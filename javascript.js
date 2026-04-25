const examples = {
    // --- HTML FELADATOK ---
    'h1': '<h1>Ez egy főcím</h1>\n<p>Ez pedig egy bekezdés alatta.</p>',
    'h2': '<h3>Kép beillesztése:</h3>\n<img src="https://picsum.photos/200" alt="Minta kép" style="border-radius: 10px;">\n<p>A fenti képet HTML-lel illesztettük be.</p>',
    'h3': '<h3>Bevásárlólista:</h3>\n<ul>\n  <li>Tej</li>\n  <li>Kenyér</li>\n  <li>Alma</li>\n</ul>',
    'h4': '<table border="1" style="width:100%; border-collapse: collapse; color: black;">\n  <tr style="background: #eee;">\n    <th>Név</th>\n    <th>Pont</th>\n  </tr>\n  <tr>\n    <td>Peti</td>\n    <td>50</td>\n  </tr>\n</table>',
    'h5': '<a href="https://www.google.com" target="_blank">Kattints ide a Google megnyitásához!</a>\n<br>\n<p>A link kék és aláhúzott alapértelmezetten.</p>',
    'h6': '\n<h1>Nézz bele a kódba!</h1>\n<p>A bal oldali szerkesztőben látsz egy szürke sort, ami az oldalon nem jelenik meg.</p>\n<p>Próbáld meg átírni a komment tartalmát!</p>',
    'h7': '<iframe src="https://www.wikipedia.org" style="width: 100%; height: 1000px; border: 2px solid #2ecc71; border-radius: 10px;"></iframe>',
    'h8': '<style>\n  .container {\n    padding: 20px;\n    background-color: #1e293b;\n    border-radius: 15px;\n    color: white;\n    font-family: sans-serif;\n  }\n  input, select {\n    width: 100%;\n    padding: 10px;\n    margin: 8px 0 15px 0;\n    border-radius: 5px;\n    border: 1px solid #334155;\n    background: #0f172a;\n    color: white;\n    box-sizing: border-box;\n  }\n  label {\n    font-size: 14px;\n    color: #10b981;\n    font-weight: bold;\n  }\n</style>\n\n<div class="container">\n  <h3>Kapcsolat</h3>\n  <label>Név:</label>\n  <input type="text" placeholder="Írd be a neved...">\n  <label>Tárgy:</label>\n  <select>\n    <option>Érdeklődés</option>\n    <option>Hiba jelentése</option>\n    <option>Egyéb</option>\n  </select>\n  <label>Születési dátum:</label>\n  <input type="date">\n</div>',
    'h9': '<style>\n  .container {\n    padding: 20px;\n    background-color: #0f172a;\n    border-radius: 15px;\n    text-align: center;\n    font-family: sans-serif;\n    color: white;\n  }\n  video {\n    width: 100%;\n    max-width: 400px;\n    border-radius: 10px;\n    border: 2px solid #10b981;\n  }\n</style>\n\n<div class="container">\n  <h3>Videó beágyazása</h3>\n  <p>HTML5 natív lejátszó használata:</p>\n  <video controls>\n    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n    A böngésződ nem támogatja a videót.\n  </video>\n</div>',
    // --- CSS FELADATOK ---
    'c1': '<style>\n  body { background-color: #1a1a1a; color: #ffffff; font-family: sans-serif; padding: 20px; }\n  .box { border: 2px solid #04AA6D; padding: 15px; border-radius: 8px; }\n</style>\n<div class="box">\n  <h2>Sötét mód aktív</h2>\n  <p>Ez egy sötét stílusú doboz.</p>\n</div>',
    'c2': '<style>\n  .card {\n    width: 200px; padding: 20px; text-align: center;\n    background: white; color: black;\n    border-radius: 15px;\n    box-shadow: 0 10px 20px rgba(0,0,0,0.2);\n  }\n</style>\n<div class="card">Árnyékolt kártya</div>',
    'c3': '<style>\n  .btn {\n    background: linear-gradient(to right, #04AA6D, #008CBA);\n    color: white; padding: 15px 32px; border: none;\n    border-radius: 5px; cursor: pointer; transition: 0.3s;\n  }\n  .btn:hover { opacity: 0.8; transform: scale(1.05); }\n</style>\n<button class="btn">Gradiens Gomb</button>',
    'c4':   '<style>\n  @keyframes pulse {\n    0% { transform: scale(1); }\n    50% { transform: scale(1.2); }\n    100% { transform: scale(1); }\n  }\n  .heart { font-size: 60px; animation: pulse 1s infinite; text-align: center; }\n</style>\n<div class="heart">❤️</div>',
   'c5': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background-color: #0f172a;\n    border-radius: 15px;\n  }\n  .circle-img {\n    width: 150px;\n    height: 150px;\n    border-radius: 50%;\n    object-fit: cover;\n    border: 5px solid #10b981;\n    box-shadow: 0 0 20px rgba(16, 185, 129, 0.5);\n  }\n</style>\n\n<div class="container">\n  <img src="https://picsum.photos/300/300" class="circle-img" alt="Profilkép minta">\n</div>',
    'c6': '<style>\n  .rotate-box {\n    width: 100px; height: 100px;\n    background: red; color: white;\n    display: flex; align-items: center; justify-content: center;\n    transition: 0.5s; cursor: pointer;\n  }\n  .rotate-box:hover { transform: rotate(45deg); background: orange; }\n</style>\n<div class="rotate-box">Húzd rám!</div>',
    'c7': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background-color: #1a1a1a;\n    border: 2px dashed #444;\n    border-radius: 15px;\n  }\n  .box {\n    width: 80px;\n    height: 80px;\n    background: linear-gradient(45deg, #2ecc71, #27ae60);\n    border-radius: 10px;\n    box-shadow: 0 0 20px rgba(46, 204, 113, 0.5);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: white;\n    font-weight: bold;\n  }\n</style>\n\n<div class="container">\n  <div class="box">Flex</div>\n</div>',
    'c8': '<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#0f172a;margin:0;"><div class="n-c"><h2>Neon Keret</h2><p>Animált szegély</p></div></div><style>.n-c{position:relative;width:200px;height:120px;background:#1e293b;color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;font-family:sans-serif;border:2px solid #10b981;animation:p 2s infinite alternate;}@keyframes p{from{box-shadow:0 0 5px #10b981;}to{box-shadow:0 0 25px #10b981;}}</style>',
    'c9': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background: linear-gradient(135deg, #0f172a 0%, #334155 100%);\n    border-radius: 15px;\n  }\n  .glass-card {\n    width: 200px;\n    height: 120px;\n    background: rgba(255, 255, 255, 0.1);\n    backdrop-filter: blur(10px);\n    -webkit-backdrop-filter: blur(10px);\n    border: 1px solid rgba(255, 255, 255, 0.2);\n    border-radius: 15px;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: white;\n    font-family: sans-serif;\n    font-weight: bold;\n    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);\n  }\n</style>\n\n<div class="container">\n  <div class="glass-card">Üveg effekt</div>\n</div>',
    
    // --- JS FELADATOK ---
    'j1': '// Interaktív üzenetek\nlet nev = prompt("Hogy hívnak?");\nif(nev) {\n  alert("Szia " + nev + "! Üdv a tanfolyamon!");\n}',
    'j2': '// Életkor ellenőrzése\nlet kor = prompt("Hány éves vagy?");\nif(kor) {\n  if(kor >= 18) {\n    alert("Te már felnőtt vagy!");\n  } else {\n    alert("Még kiskorú vagy.");\n  }\n}',
    'j3': 'function frissit() {\n  document.body.innerHTML = "<h1>" + new Date().toLocaleTimeString() + "</h1>";\n}\nsetInterval(frissit, 1000);\nfrissit();',
    'j4': 'function szinvaltas(){document.body.style.backgroundColor="#"+Math.floor(Math.random()*16777215).toString(16);}document.body.innerHTML="<button id=\\"gomb\\">Színváltás</button>";document.getElementById("gomb").onclick=szinvaltas;','j4': 'window.onload=function(){document.body.innerHTML="<button id=\\"gomb\\">Színváltás</button>";document.getElementById("gomb").onclick=function(){document.body.style.backgroundColor="#"+Math.floor(Math.random()*16777215).toString(16);};};',
    'j5': 'let a = prompt("Első szám:");\nlet b = prompt("Második szám:");\nlet osszeg = Number(a) + Number(b);\nalert("Az eredmény: " + osszeg);',
    'j6': 'let ora = new Date().getHours();\nif (ora < 12) {\n  alert("Jó reggelt!");\n} else {\n  alert("Jó napot / estét!");\n}',
    'j7': '// Betűszámláló (szóközök nélkül)\nlet mondat = prompt("Írj be egy mondatot:");\nif (mondat) {\n    let tisztaSzoveg = mondat.replace(/\\s+/g, "");\n    let darab = tisztaSzoveg.length;\n    alert("A mondat " + darab + " betűt tartalmaz (szóközök nélkül).");\n}',
    'j8': '// Átlagszámító program\nlet bevitel = prompt("Adj meg számokat vesszővel elválasztva (pl: 4,5,3,5):");\nif (bevitel) {\n    let szamok = bevitel.split(",").map(Number);\n    let osszeg = 0;\n    for (let i = 0; i < szamok.length; i++) {\n        osszeg += szamok[i];\n    }\n    let atlag = osszeg / szamok.length;\n    alert("A számok átlaga: " + atlag.toFixed(2));\n}',
   'j9': '\n<div class="dice-box">\n  <div id="dice" class="dice">\n    <div class="face f1">1</div>\n    <div class="face f2">6</div>\n    <div class="face f3">3</div>\n    <div class="face f4">4</div>\n    <div class="face f5">2</div>\n    <div class="face f6">5</div>\n  </div>\n</div>\n\n<button onclick="roll()">Dobás!</button>\n\n<style>\n  body { display: flex; flex-direction: column; align-items: center; background: #1e272e; color: white; font-family: sans-serif; }\n  .dice-box { perspective: 400px; margin: 50px; }\n  .dice { width: 60px; height: 60px; position: relative; transform-style: preserve-3d; transition: transform 1s; }\n  .face { position: absolute; width: 60px; height: 60px; background: #1e272e; border: 2px solid #2ecc71; color: #2ecc71; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; border-radius: 8px; }\n  .f1 { transform: translateZ(30px); }\n  .f2 { transform: rotateY(180deg) translateZ(30px); }\n  .f3 { transform: rotateY(90deg) translateZ(30px); }\n  .f4 { transform: rotateY(-90deg) translateZ(30px); }\n  .f5 { transform: rotateX(90deg) translateZ(30px); }\n  .f6 { transform: rotateX(-90deg) translateZ(30px); }\n  button { background: #2ecc71; border: none; padding: 10px 20px; color: white; border-radius: 5px; cursor: pointer; }\n</style>\n\n<script>\n  function roll() {\n    const dice = document.getElementById("dice");\n    const x = Math.floor(Math.random() * 4) * 90 + 720;\n    const y = Math.floor(Math.random() * 4) * 90 + 720;\n    dice.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;\n  }\n</script>',


    // --- PYTHON FELADATOK ---
    'p1': 'a = 15\nb = 4\nprint(f"Összeg: {a + b}")\nprint(f"Szorzat: {a * b}")',
    'p2': 'import random\nszam = random.randint(1, 100)\nprint(f"A szerencseszámod ma: {szam}")',
    'p3': 'gyumolcsok = ["Alma", "Banán", "Eper", "Kivi"]\nprint("A listám tartalma:")\nfor g in gyumolcsok:\n    print(f"- {g}")',
    'p4': 'def udvozol(nev):\n    print(f"Szia {nev}! Ez egy Python függvény kimenete.")\n\nudvozol("Tanuló")',
    'p5': 'szam = 7\nif szam % 2 == 0:\n    print(f"A {szam} paros szam.")\nelse:\n    print(f"A {szam} paratlan szam.")',
    'p6': 'import time\nprint("Kiloves indul:")\nfor i in range(5, 0, -1):\n    print(i)\nprint("BUMM! 🚀")',
    'p7': 'import random\nszam = random.randint(1, 10)\ntipp = int(input("Gondoltam egy számra 1 és 10 között. Tippelj: "))\nif tipp == szam:\n    print("Talált!")\nelse:\n    print("Nem talált. A szám:", szam)',
    'p8': '# Szöveg megfordító\nszoveg = "Kódoló Akadémia"\nmegforditva = szoveg[::-1]\n\nprint(f"Eredeti szöveg: {szoveg}")\nprint(f"Megfordítva: {megforditva}")\n\nif szoveg.lower() == megforditva.lower():\n    print("Ez egy palindrom! (Oda-vissza ugyanaz)")',
    'p9': '# Rajzoljunk egy háromszöget csillagokból!\nmagassag = 5\n\nprint(f"Háromszög kirajzolása ({magassag} sor):")\nfor i in range(1, magassag + 1):\n    print("*" * i)\n\nprint("\\nKész is!")'
};

// --- BETÖLTÉS ÉS MEGJELENÍTÉS ---
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang');
    const ex = urlParams.get('ex');
    
    const editor = document.getElementById('editor');
    const langDisplay = document.getElementById('current-lang');

    if (lang && ex) {
        if (langDisplay) langDisplay.innerText = "Nyelv: " + lang.toUpperCase();
        if (editor) editor.value = examples[ex] || "// Írd ide a kódot...";
        
        // Automatikus futtatás betöltéskor
        setTimeout(runCode, 500);
    }
};

// --- FUTTATÁS LOGIKA ---
function runCode() {
    const code = document.getElementById('editor').value;
    const preview = document.getElementById('preview').contentWindow.document;
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang');

    preview.open();
    
    if (lang === 'html' || lang === 'css') {
        preview.write(code);
    } 
    else if (lang === 'js') {
        preview.write('<script>' + code + '<\/script><p style="color:gray; font-family:sans-serif;">(A JS kód lefutott.)</p>');
    } 
    else if (lang === 'python') {
        // Brython (Python) környezet összeállítása az iframe-ben
        preview.write(`
            <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/brython/3.10.5/brython.min.js"><\/script>
            <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/brython/3.10.5/brython_stdlib.min.js"><\/script>
            <body onload="brython()">
                <script type="text/python">
from browser import document
import sys

class MyOutput:
    def write(self, text):
        document['console'].innerHTML += text
sys.stdout = MyOutput()

try:
${code.split('\n').map(line => '    ' + line).join('\n')}
except Exception as e:
    print(e)
                <\/script>
                <div id="console" style="font-family:monospace; background:#000; color:#0f0; padding:15px; border-radius:5px; min-height:100px; white-space:pre-wrap;"></div>
            </body>
        `);
    }
    
    preview.close();
}
function showCat(catId) {
            document.querySelectorAll('.category-content').forEach(c => c.classList.remove('active'));
            document.getElementById(catId).classList.add('active');
            document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
            event.currentTarget.classList.add('active');
        }

// --- VILÁGÓRA ÉS DÁTUM MOTOR ---
// --- 1. A függvény legyen kívül ---
 function clockEngine() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const clockElement = document.getElementById('digital-clock');
    if (clockElement) {
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        dateElement.textContent = now.toLocaleDateString('hu-HU', options);
    }
}

// --- 2. A betöltő rész (keresd meg a fájlodban a window.onload-ot) ---
window.onload = function() {
    // 1. Az óra elindítása
    setInterval(clockEngine, 1000);
    clockEngine();

    // 2. A korábbi szerkesztő kódod (példa)
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang');
    const ex = urlParams.get('ex');
    const editor = document.getElementById('editor');

    if (lang && ex && editor) {
        editor.value = examples[ex] || "// Írd ide a kódot...";
        setTimeout(runCode, 500);
    }
};

// --- TANULÁSI STOPPER LOGIKA ---
let stopperInterval;
let stopperSeconds = 0;
let isStopperRunning = false;

function toggleStopper() {
    const btn = document.getElementById('stopper-btn');
    const display = document.getElementById('stopper-display');

    if (!isStopperRunning) {
        // Indítás
        isStopperRunning = true;
        btn.innerText = "Megállítás";
        btn.style.backgroundColor = "#e74c3c"; // Pirosra vált megállításkor
        stopperInterval = setInterval(() => {
            stopperSeconds++;
            const h = String(Math.floor(stopperSeconds / 3600)).padStart(2, '0');
            const m = String(Math.floor((stopperSeconds % 3600) / 60)).padStart(2, '0');
            const s = String(stopperSeconds % 60).padStart(2, '0');
            display.innerText = `${h}:${m}:${s}`;
        }, 1000);
    } else {
        // Megállítás
        isStopperRunning = false;
        btn.innerText = "Folytatás";
        btn.style.backgroundColor = "#2ecc71"; // Vissza zöldre
        clearInterval(stopperInterval);
    }
}

function resetStopper() {
    isStopperRunning = false;
    clearInterval(stopperInterval);
    stopperSeconds = 0;
    const display = document.getElementById('stopper-display');
    const btn = document.getElementById('stopper-btn');
    if (display) display.innerText = "00:00:00";
    if (btn) {
        btn.innerText = "Indítás";
        btn.style.backgroundColor = "#34495e";
    }
}

function toggleMenu() {
    document.getElementById("myDropdown").classList.toggle("show");
}

// Opcionális: Ha a menün kívülre kattintasz, záródjon be
window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                // Csak akkor zárjuk be, ha nem a menü belsejére kattintott (pl. stopper gombra)
                if (!openDropdown.contains(event.target)) {
                    openDropdown.classList.remove('show');
                }
            }
        }
    }
}

function openDicePage() {
    const newWin = window.open('', '_blank');
    
    // Véletlenszerű forgatás generálása az induláshoz
    const x = Math.floor(Math.random() * 4) * 90 + 1080;
    const y = Math.floor(Math.random() * 4) * 90 + 1080;

    newWin.document.write(`
        <!DOCTYPE html>
        <html lang="hu">
        <head>
            <meta charset="UTF-8">
            <title>3D Kockadobás</title>
            <style>
                /* Alap oldal stílus a képeid alapján */
                body { 
                    background-color: #0f172a; 
                    color: white; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    height: 100vh; 
                    margin: 0; 
                    font-family: sans-serif; 
                }

                .main-card {
                    background-color: #1e293b;
                    padding: 40px;
                    border-radius: 16px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    text-align: center;
                }

                h1 { font-size: 22px; margin-bottom: 30px; }

                /* A te CSS-ed innen indul (kicsit nagyobb mérettel a láthatóságért) */
                .dice-container {
                    width: 80px;
                    height: 80px;
                    perspective: 400px;
                    margin: 0 auto;
                }

                .dice {
                    width: 100%;
                    height: 100%;
                    position: relative;
                    transform-style: preserve-3d;
                    transition: transform 1.5s cubic-bezier(0.17, 0.67, 0.83, 0.67);
                }

                .face {
                    position: absolute;
                    width: 80px;
                    height: 80px;
                    background: #0f172a;
                    border: 3px solid #10b981; /* A zöld szín a képedről */
                    color: #10b981;
                    font-size: 32px;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 12px;
                    box-shadow: inset 0 0 10px rgba(16, 185, 129, 0.2);
                }

                .f1 { transform: translateZ(40px); }
                .f2 { transform: rotateY(180deg) translateZ(40px); }
                .f3 { transform: rotateY(90deg) translateZ(40px); }
                .f4 { transform: rotateY(-90deg) translateZ(40px); }
                .f5 { transform: rotateX(90deg) translateZ(40px); }
                .f6 { transform: rotateX(-90deg) translateZ(40px); }

                /* Zöld gomb stílus */
                .roll-btn {
                    margin-top: 30px;
                    background-color: #10b981;
                    border: none;
                    padding: 12px 40px;
                    color: white;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: bold;
                    transition: 0.2s;
                }
                .roll-btn:hover { background-color: #059669; }
            </style>
        </head>
        <body>
            <div class="main-card">
                <h1>3D Kockadobás</h1>
                <div class="dice-container">
                    <div id="dice" class="dice">
                        <div class="face f1">1</div>
                        <div class="face f2">6</div>
                        <div class="face f3">3</div>
                        <div class="face f4">4</div>
                        <div class="face f5">2</div>
                        <div class="face f6">5</div>
                    </div>
                </div>
                <button class="roll-btn" onclick="roll()">Új dobás!</button>
            </div>

            <script>
                function roll() {
                    const dice = document.getElementById('dice');
                    const xRand = Math.floor(Math.random() * 4) * 90 + 1080;
                    const yRand = Math.floor(Math.random() * 4) * 90 + 1080;
                    
                    dice.style.transition = 'none';
                    dice.style.transform = 'rotateX(0deg) rotateY(0deg)';
                    
                    setTimeout(() => {
                        dice.style.transition = 'transform 1.5s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
                        dice.style.transform = "rotateX(" + xRand + "deg) rotateY(" + yRand + "deg)";
                    }, 50);
                }
                window.onload = roll;
            <\/script>
        </body>
        </html>
    `);
    newWin.document.close();
}

