const questions = [

{
question:"Ibu kota Kalimantan Tengah adalah?",
options:["Palangka Raya","Sampit","Pangkalan Bun"],
answer:"Palangka Raya"
},

{
question:"Suku terbesar di Kalimantan Tengah adalah?",
options:["Dayak","Baduy","Asmat"],
answer:"Dayak"
},

{
question:"Rumah adat Kalimantan Tengah disebut?",
options:["Betang","Joglo","Gadang"],
answer:"Betang"
},

{
question:"Senjata tradisional Dayak adalah?",
options:["Mandau","Rencong","Keris"],
answer:"Mandau"
},

{
question:"Burung khas Kalimantan yang menjadi simbol budaya Dayak adalah?",
options:["Enggang","Merak","Cendrawasih"],
answer:"Enggang"
},

{
question:"Taman Nasional terkenal di Kalimantan Tengah adalah?",
options:["Tanjung Puting","Baluran","Ujung Kulon"],
answer:"Tanjung Puting"
},

{
question:"Hewan yang dilindungi di Tanjung Puting adalah?",
options:["Orangutan","Komodo","Badak Jawa"],
answer:"Orangutan"
},

{
question:"Bahasa Dayak yang banyak digunakan di Kalimantan Tengah adalah?",
options:["Ngaju","Bugis","Minang"],
answer:"Ngaju"
},

{
question:"Perisai tradisional Dayak disebut?",
options:["Talawang","Kujang","Celurit"],
answer:"Talawang"
},

{
question:"Upacara adat kematian masyarakat Dayak disebut?",
options:["Tiwah","Ngaben","Rambu Solo"],
answer:"Tiwah"
},

{
question:"Festival budaya terbesar Kalimantan Tengah adalah?",
options:["Isen Mulang","Tabuik","Cap Go Meh"],
answer:"Isen Mulang"
},

{
question:"Sungai terkenal yang melintasi Palangka Raya adalah?",
options:["Kahayan","Brantas","Musi"],
answer:"Kahayan"
},

{
question:"Alat musik tradisional Dayak yang dipetik adalah?",
options:["Sape","Angklung","Kolintang"],
answer:"Sape"
},

{
question:"Rumah Betang biasanya dihuni oleh?",
options:["Banyak keluarga","Satu keluarga","Kepala adat saja"],
answer:"Banyak keluarga"
},

{
question:"Motif ukiran Dayak banyak terinspirasi dari?",
options:["Alam","Teknologi","Kendaraan"],
answer:"Alam"
},

{
question:"Warna yang sering mendominasi pakaian adat Dayak adalah?",
options:["Merah","Putih","Ungu"],
answer:"Merah"
},

{
question:"Kabupaten tempat Kota Sampit berada adalah?",
options:["Kotawaringin Timur","Kapuas","Katingan"],
answer:"Kotawaringin Timur"
},

{
question:"Pangkalan Bun merupakan ibu kota Kabupaten?",
options:["Kotawaringin Barat","Seruyan","Kapuas"],
answer:"Kotawaringin Barat"
},

{
question:"Burung Enggang melambangkan?",
options:["Kebesaran","Kesedihan","Kemarahan"],
answer:"Kebesaran"
},

{
question:"Mandau digunakan sebagai?",
options:["Senjata adat","Alat musik","Perhiasan"],
answer:"Senjata adat"
},

{
question:"Kalimantan Tengah terkenal dengan hutan?",
options:["Hutan hujan tropis","Hutan gugur","Hutan salju"],
answer:"Hutan hujan tropis"
},

{
question:"Tarian tradisional Dayak sering digunakan untuk?",
options:["Penyambutan tamu","Panen padi","Perang laut"],
answer:"Penyambutan tamu"
},

{
question:"Nama lain burung rangkong adalah?",
options:["Enggang","Merpati","Elang"],
answer:"Enggang"
},

{
question:"Motto Provinsi Kalimantan Tengah adalah?",
options:["Isen Mulang","Huma Betang","Maju Terus"],
answer:"Isen Mulang"
},

{
question:"Tiwah bertujuan untuk?",
options:["Mengantar roh leluhur","Pesta panen","Pernikahan adat"],
answer:"Mengantar roh leluhur"
},

{
question:"Suku Dayak yang banyak mendiami daerah aliran Sungai Kahayan adalah?",
options:["Ngaju","Dani","Mentawai"],
answer:"Ngaju"
},

{
question:"Bahan utama pembuatan Rumah Betang tradisional adalah?",
options:["Kayu","Batu","Bambu"],
answer:"Kayu"
},

{
question:"Ornamen Dayak sering menggambarkan?",
options:["Hewan dan tumbuhan","Gedung","Kendaraan"],
answer:"Hewan dan tumbuhan"
},

{
question:"Palangka Raya diresmikan sebagai ibu kota Kalimantan Tengah pada masa presiden?",
options:["Soekarno","Soeharto","Habibie"],
answer:"Soekarno"
},

{
question:"Salah satu sungai terpanjang yang mengalir di Kalimantan Tengah adalah?",
options:["Barito","Ciliwung","Bengawan Solo"],
answer:"Barito"
}

];

const menuScreen = document.getElementById("menuScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const questionNumber = document.getElementById("questionNumber");
const finalScore = document.getElementById("finalScore");

const bgMusic = document.getElementById("bgMusic");

let currentQuestion = 0;
let score = 100;
let timer;
let timeLeft = 30;

const penalty = 100 / questions.length;

function shuffle(array){

    for(let i = array.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

document
.getElementById("playBtn")
.addEventListener("click", startGame);

function startGame(){

    if(bgMusic){

        bgMusic.volume = 0.3;

        bgMusic.play().catch(() => {});
    }

    currentQuestion = 0;

    score = 100;

    shuffle(questions);

    menuScreen.classList.remove("active");

    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    loadQuestion();
}

function loadQuestion(){

    if(currentQuestion >= questions.length){

        finishQuiz();

        return;
    }

    clearInterval(timer);

    timeLeft = 30;

    timerEl.innerText = timeLeft;

    timer = setInterval(() => {

        timeLeft--;

        timerEl.innerText = timeLeft;

        if(timeLeft <= 0){

            wrongAnswer();

            nextQuestion();
        }

    },1000);

    const q = questions[currentQuestion];

    questionNumber.innerText =
    `Soal ${currentQuestion + 1}/${questions.length}`;

    questionEl.innerText =
    q.question;

    answersEl.innerHTML = "";

    const shuffledOptions =
    shuffle([...q.options]);

    shuffledOptions.forEach(option => {

        const btn =
        document.createElement("button");

        btn.classList.add("answer-btn");

        btn.innerText = option;

        btn.addEventListener("click", () => {

            clearInterval(timer);

            if(option !== q.answer){

                wrongAnswer();
            }

            nextQuestion();

        });

        answersEl.appendChild(btn);

    });

}

function wrongAnswer(){

    score -= penalty;

    if(score < 0){

        score = 0;
    }

}

function nextQuestion(){

    currentQuestion++;

    loadQuestion();

}

function finishQuiz(){

    clearInterval(timer);

    quizScreen.classList.remove("active");

    resultScreen.classList.add("active");

    finalScore.innerHTML =
    `🏆 Nilai Akhir: ${Math.round(score)}%`;

}

function restartGame(){

    currentQuestion = 0;

    score = 100;

    shuffle(questions);

    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    loadQuestion();

}

function backToMenu(){

    clearInterval(timer);

    quizScreen.classList.remove("active");

    resultScreen.classList.remove("active");

    menuScreen.classList.add("active");

}

function toggleMusic(){

    if(!bgMusic) return;

    if(bgMusic.paused){

        bgMusic.play();

    }else{

        bgMusic.pause();

    }

}