const bgImages = [
    "/static/assets/champions/Akali_5.jpg",
    "/static/assets/champions/Briar_0.jpg",
    "/static/assets/champions/Ashe_17.jpg",
    "/static/assets/champions/Chogath_0.jpg",
    "/static/assets/champions/Morgana_0.jpg",
    "/static/assets/champions/Akali_68.jpg",
    "/static/assets/champions/Irelia_1.jpg",
    "/static/assets/champions/Soraka_27.jpg",
    "/static/assets/champions/Irelia_55.jpg",
    "/static/assets/champions/Volibear_1.jpg",
    "/static/assets/champions/Yunara_0.jpg",
    "/static/assets/champions/Soraka_27.jpg",
    "/static/assets/champions/Ahri_86.jpg"
];

let currentBgIndex = 0;

function initBackgrounds() {
    const container = document.getElementById('bg-container');
    
    bgImages.forEach((url, index) => {
        const div = document.createElement('div');
        div.className = 'bg-slide';
        div.style.backgroundImage = `url('${url}')`;
        if (index === 0) div.classList.add('active');
        container.appendChild(div);
    });

    setInterval(() => {
        const slides = document.querySelectorAll('.bg-slide');
        slides[currentBgIndex].classList.remove('active');
        currentBgIndex = (currentBgIndex + 1) % slides.length;
        slides[currentBgIndex].classList.add('active');
    }, 7000);
}

document.addEventListener("DOMContentLoaded", () => {
    generateInputs();
    initBackgrounds();
});

//DATA KOLOM FITUR (38 Kolom)
const featureColumns = [
    { name: "blueWardsPlaced", min: 0, max: 100 }, { name: "blueWardsDestroyed", min: 0, max: 20 },
    { name: "blueFirstBlood", min: 0, max: 1 }, { name: "blueKills", min: 0, max: 30 },
    { name: "blueDeaths", min: 0, max: 30 }, { name: "blueAssists", min: 0, max: 50 },
    { name: "blueEliteMonsters", min: 0, max: 4 }, { name: "blueDragons", min: 0, max: 1 },
    { name: "blueHeralds", min: 0, max: 1 }, { name: "blueTowersDestroyed", min: 0, max: 5 },
    { name: "blueTotalGold", min: 10000, max: 25000 }, { name: "blueAvgLevel", min: 5, max: 9 },
    { name: "blueTotalExperience", min: 12000, max: 25000 }, { name: "blueTotalMinionsKilled", min: 150, max: 300 },
    { name: "blueTotalJungleMinionsKilled", min: 30, max: 80 }, { name: "blueGoldDiff", min: -8000, max: 8000 },
    { name: "blueExperienceDiff", min: -8000, max: 8000 }, { name: "blueCSPerMin", min: 15, max: 35 },
    { name: "blueGoldPerMin", min: 1000, max: 2500 },
    { name: "redWardsPlaced", min: 0, max: 100 }, { name: "redWardsDestroyed", min: 0, max: 20 },
    { name: "redFirstBlood", min: 0, max: 1 }, { name: "redKills", min: 0, max: 30 },
    { name: "redDeaths", min: 0, max: 30 }, { name: "redAssists", min: 0, max: 50 },
    { name: "redEliteMonsters", min: 0, max: 4 }, { name: "redDragons", min: 0, max: 1 },
    { name: "redHeralds", min: 0, max: 1 }, { name: "redTowersDestroyed", min: 0, max: 5 },
    { name: "redTotalGold", min: 10000, max: 25000 }, { name: "redAvgLevel", min: 5, max: 9 },
    { name: "redTotalExperience", min: 12000, max: 25000 }, { name: "redTotalMinionsKilled", min: 150, max: 300 },
    { name: "redTotalJungleMinionsKilled", min: 30, max: 80 }, { name: "redGoldDiff", min: -8000, max: 8000 },
    { name: "redExperienceDiff", min: -8000, max: 8000 }, { name: "redCSPerMin", min: 15, max: 35 },
    { name: "redGoldPerMin", min: 1000, max: 2500 }
];

//Input Otomatis
function generateInputs() {
    const container = document.getElementById('inputContainer');
    container.innerHTML = '';
    featureColumns.forEach((col, index) => {
        const div = document.createElement('div');
        div.className = 'input-wrap';
        const labelText = col.name.replace(/([A-Z])/g, ' $1').toUpperCase();
        div.innerHTML = `<label>${labelText}</label>
            <input type="number" step="any" name="${col.name}" id="input-${index}" 
                   placeholder="-" data-min="${col.min}" data-max="${col.max}" required>`;
        container.appendChild(div);
    });
}
//Menu
function openMenu() { document.getElementById('sidebarMenu').classList.add('active'); }
function closeMenu() { document.getElementById('sidebarMenu').classList.remove('active'); }

//Hextech Re-Roll
function smartRandom() {
    const isWin = Math.random() > 0.5; 
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        const min = parseFloat(input.dataset.min);
        const max = parseFloat(input.dataset.max);
        let val;
        
        //Agar data masuk akal
        if (input.name.includes('Diff')) {
            val = isWin ? randomNumber(1000, max) : randomNumber(min, -1000);
            if(input.name.includes('red')) val = -val;
        } else if (input.name.includes('blue') && isWin) {
            val = randomNumber((min+max)/2, max);
        } else if (input.name.includes('red') && !isWin) {
            val = randomNumber((min+max)/2, max);
        } else {
            val = randomNumber(min, (min+max)/2);
        }

        if(input.name.includes("PerMin") || input.name.includes("Avg")) {
            input.value = val.toFixed(2);
        } else {
            input.value = Math.floor(val);
        }
    });
}
function randomNumber(min, max) { return Math.random() * (max - min) + min; }

//prediksi
document.getElementById('predictForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.querySelector('.btn-analyze');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<span class="btn-text">ANALYZING...</span><div class="btn-shine"></div>';
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        
        if(result.error) {
            alert("Error: " + result.error);
        } else {
            showResult(result);
        }
        
    } catch(err) {
        alert("Gagal terhubung ke server. Pastikan app.py berjalan.");
        console.error(err);
    } finally {
        btn.innerHTML = originalText;
    }
});

function showResult(data) {
    const modal = document.getElementById('resultModal');
    const score = document.getElementById('confidenceScore');
    const img = document.getElementById('resultImage');
    const list = document.getElementById('analysisList');
    
    const visualContainer = document.querySelector('.modal-visual');

    document.getElementById('mainResult').classList.remove('hidden');
    document.getElementById('mainResult').style.display = 'block';
    document.getElementById('analysisSection').classList.add('hidden');
    document.getElementById('analysisSection').style.display = 'none';

    visualContainer.classList.remove('victory-mode', 'defeat-mode');

    let audioSrc = '';
    
    if (data.prediction === 1) {
        // --- VICTORY ---
        img.src = "/static/assets/victory.png"; 
        audioSrc = "/static/assets/victory.mp3";
        visualContainer.classList.add('victory-mode');
    } else {
        // --- DEFEAT ---
        img.src = "/static/assets/defeat.png";
        audioSrc = "/static/assets/defeat.mp3";
        visualContainer.classList.add('defeat-mode');
    }
    
    //Tampilkan Skor
    score.textContent = data.confidence + "%";
    
    // Isi List Analisis
    list.innerHTML = "";
    if(data.analysis) {
        data.analysis.forEach(txt => {
            const li = document.createElement('li');
            li.textContent = txt;
            list.appendChild(li);
        });
    }

    const audio = new Audio(audioSrc);
    audio.play().catch(e => console.log("Autoplay audio blocked by browser"));
    
    modal.classList.add('show');
}
function showAnalysis() {
    document.getElementById('mainResult').style.display = 'none';
    document.getElementById('analysisSection').style.display = 'block';
    document.getElementById('analysisSection').classList.remove('hidden');
}

function hideAnalysis() {
    document.getElementById('analysisSection').style.display = 'none';
    document.getElementById('mainResult').style.display = 'block';
}

function closeModal() {
    document.getElementById('resultModal').classList.remove('show');
}