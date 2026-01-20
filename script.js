function genererExercice(niveau) {
    document.getElementById("exercices").style.display = "block";
    document.getElementById("resultats").style.display = "none";

    // Niveaux : 1AC = facile, 2AC = moyen, 3AC = difficile
    let max, typeEq;
    if (niveau === "1AC") { max = 10; typeEq = 1; }
    if (niveau === "2AC") { max = 20; typeEq = 2; }
    if (niveau === "3AC") { max = 50; typeEq = 3; }

    // Générer équation
    let eq, solEq;
    if (typeEq === 1) {
        // x + a = b
        let a = Math.floor(Math.random() * max) + 1;
        let b = Math.floor(Math.random() * max) + a + 1;
        eq = `x + ${a} = ${b}`;
        solEq = b - a;
    } else if (typeEq === 2) {
        // 2x + 3 = 7
        let a = Math.floor(Math.random() * max) + 1;
        let b = Math.floor(Math.random() * max) + 1;
        let c = a * b + Math.floor(Math.random() * max);
        eq = `${a}x + ${b} = ${c}`;
        solEq = (c - b) / a;
    } else {
        // 2ᵉ degré : x^2 - px + q = 0
        let x1 = Math.floor(Math.random() * max) + 1;
        let x2 = Math.floor(Math.random() * max) + 1;
        let p = x1 + x2;
        let q = x1 * x2;
        eq = `x² - ${p}x + ${q} = 0`;
        solEq = `${x1} ou ${x2}`;
    }

    document.getElementById("eq1").innerText = eq;
    document.getElementById("eq1").dataset.solution = solEq;

    // Générer problème plus difficile
    let prob, solProb;
    if (niveau === "1AC") {
        let a = Math.floor(Math.random() * 10) + 1;
        let b = Math.floor(Math.random() * 10) + 1;
        prob = `Si tu as ${a} pommes et que tu en achètes ${b} autres, combien as-tu de pommes ?`;
        solProb = a + b;
    } else if (niveau === "2AC") {
        let a = Math.floor(Math.random() * 10) + 5;
        let b = Math.floor(Math.random() * 10) + 5;
        let c = a + b;
        prob = `Ali a ${a} billes, Sami a ${b} billes de plus. Combien ont-ils de billes au total ?`;
        solProb = c;
    } else {
        let k = Math.floor(Math.random() * 10) + 1;
        let s = k + Math.floor(Math.random() * 5) + 1;
        let a = 3 * s;
        prob = `Ali a 3 fois plus de billes que Sami. Sami a ${s} billes et Karim a ${k} billes. Combien Ali a de billes ?`;
        solProb = a;
    }

    document.getElementById("prob1").innerText = prob;
    document.getElementById("prob1").dataset.solution = solProb;
}

// Vérification des réponses
document.getElementById("verifierBtn").addEventListener("click", function() {
    const r1 = document.getElementById("reponse1").value.trim();
    const r2 = document.getElementById("reponse2").value.trim();

    const sol1 = document.getElementById("eq1").dataset.solution;
    const sol2 = document.getElementById("prob1").dataset.solution;

    document.getElementById("res1").innerText = (r1 == sol1) ? "👍 Correct !" : `👎 Faux ! (Réponse: ${sol1})`;
    document.getElementById("res2").innerText = (r2 == sol2) ? "👍 Correct !" : `👎 Faux ! (Réponse: ${sol2})`;

    document.getElementById("resultats").style.display = "block";
});
