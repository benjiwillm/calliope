const input = document.getElementById('user-input');
const output = document.getElementById('output');

const questions = [
    "Quelle est votre requête ?",
    "Pourquoi avez-vous besoin d'une IA",
    "Qu’est-ce qui, dans votre demande, provient de vous ?",
    "Acceptez-vous que l'énergie nécessaire à ce calcul soit extraite d'un sol que vous ne foulez pas ?",
    "Acceptez-vous que 500ml d'eau soient évaporés pour traiter cette requête ?",
    "Quel effort remplacez-vous par cette simple touche Entrée ?",
    "Que restera-t-il de votre idée si cette machine refuse de répondre ?"

];

let step = 0;
let journal = [];

// Fonction ask question
function askQuestion() {
    output.innerHTML = "";

    if (step < questions.length) {
        output.innerHTML = `<span class="machine-question">${questions[step]}</span>`;
        step++;
    } else {
        renderFinalWork();
    }
}

// début
askQuestion();

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const val = input.value;
        if (val === "") return;

        // Enregistrer 
        journal.push({q: questions[step-1], a: val});
        
        output.innerHTML = `<span class="user-answer">> ${val}</span>`;
        input.value = "";

        // Passer 
        askQuestion();
        
        // Scroll
        window.scrollTo(0, document.body.scrollHeight);
    }
});

function renderFinalWork() {
    document.getElementById('input-line').style.display = 'none';
    output.innerHTML = `
        <div class="final-report">
            <h1>RAPPORT D'ABANDON DU PROCESSUS</h1>
            <hr>
            <div class="cquoi">
                <p>Ce n'est pas ici que vous aurez un produit fini. Vous avez choisi l'efficacité, voici votre sacrifice :</p>
            </div>    
            <br>
            ${journal.map(item => `
                <div class="bloc-recap">
                    <strong class="label-audit">Interrogation :</strong>
                    <div class="texte-question">${item.q}</div>
                    
                    <strong class="label-audit">Trace humaine :</strong>
                    <div class="texte-reponse">${item.a}</div>
                </div>
            `).join('')}
            <hr>
            <p class="fini">[ - Fin de la médiation artistique -  ]</p>
        </div>
    `;
}