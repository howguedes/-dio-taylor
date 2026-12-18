const correctAnswers = {
    q1: "Taylor Swift",
    q2: "2012",
    q3: "Someone Like You",
    q4: "1989",
    q5: "Reading"
};

const total = Object.keys(correctAnswers).length;
let playerName = "";

const nameInput = document.getElementById("playerName");
const startError = document.getElementById("startError");
const quizError = document.getElementById("quizError");
const quizForm = document.getElementById("quizForm");

function startGame() {
    playerName = nameInput.value.trim();

    if (!playerName) {
        startError.textContent = "Digite seu nome para começar.";
        nameInput.focus();
        return;
    }

    startError.textContent = "";
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    window.scrollTo({ top: 0 });
}

nameInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") startGame();
});

nameInput.addEventListener("input", function () {
    startError.textContent = "";
});

function updateProgress() {
    const answered = Object.keys(correctAnswers).filter(function (q) {
        return quizForm.querySelector('input[name="' + q + '"]:checked');
    }).length;

    document.getElementById("progressBar").style.width = (answered / total) * 100 + "%";
    document.getElementById("progressText").textContent = answered + " de " + total + " respondidas";

    if (answered === total) quizError.textContent = "";
}

quizForm.addEventListener("change", updateProgress);

quizForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let score = 0;

    for (const question in correctAnswers) {
        const selected = quizForm.querySelector('input[name="' + question + '"]:checked');

        if (!selected) {
            quizError.textContent = "Responda todas as perguntas antes de enviar.";
            const missing = quizForm.querySelector('input[name="' + question + '"]');
            missing.closest(".question").scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        if (selected.value === correctAnswers[question]) score++;
    }

    quizError.textContent = "";
    saveScore(playerName, score);
    showResult(playerName, score);
});

function saveScore(name, score) {
    let ranking = [];

    try {
        ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    } catch (err) {
        ranking = [];
    }

    ranking.push({ name, score });
    ranking.sort(function (a, b) { return b.score - a.score; });
    ranking = ranking.slice(0, 5);

    try {
        localStorage.setItem("ranking", JSON.stringify(ranking));
    } catch (err) { }
}

function getMessage(score) {
    if (score === total) return "Perfeito. Você é uma verdadeira Swiftie.";
    if (score >= 4) return "Quase perfeito. Você manja do assunto.";
    if (score >= 3) return "Bom resultado. Dá para chegar mais longe.";
    return "Hora de ouvir a discografia de novo.";
}

function showResult(name, score) {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    window.scrollTo({ top: 0 });

    const scoreBox = document.getElementById("scoreBox");
    scoreBox.innerHTML = "";

    const big = document.createElement("div");
    big.className = "score-number";
    big.innerHTML = score + "<small>/" + total + "</small>";

    const title = document.createElement("h2");
    title.textContent = name + ", você acertou " + score + " de " + total;

    const msg = document.createElement("p");
    msg.textContent = getMessage(score);

    scoreBox.append(big, title, msg);

    let ranking = [];
    try {
        ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    } catch (err) {
        ranking = [];
    }

    const rankingBox = document.getElementById("rankingBox");
    rankingBox.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Ranking";
    rankingBox.appendChild(heading);

    if (ranking.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Nenhum jogador ainda.";
        rankingBox.appendChild(empty);
        return;
    }

    const list = document.createElement("ol");
    list.className = "ranking-list";

    ranking.forEach(function (item, index) {
        const li = document.createElement("li");
        if (index === 0) li.classList.add("first");

        const pos = document.createElement("span");
        pos.className = "pos";
        pos.textContent = index + 1;

        const who = document.createElement("span");
        who.className = "who";
        who.textContent = item.name;

        const pts = document.createElement("span");
        pts.className = "pts";
        pts.textContent = item.score + " pts";

        li.append(pos, who, pts);
        list.appendChild(li);
    });

    rankingBox.appendChild(list);
}

function restartGame() {
    location.reload();
}