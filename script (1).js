:root {
    --fundo: #0f172a;
    --cartao: #1e293b;
    --texto: #f8fafc;
    --subtexto: #cbd5e1;
    --destaque: #38bdf8;
    --destaque-hover: #0284c7;
}

body.claro {
    --fundo: #f1f5f9;
    --cartao: #ffffff;
    --texto: #0f172a;
    --subtexto: #475569;
    --destaque: #2563eb;
    --destaque-hover: #1d4ed8;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background-color: var(--fundo);
    color: var(--texto);
    line-height: 1.6;
    transition: background-color 0.3s, color 0.3s;
}

header {
    background-color: var(--cartao);
    text-align: center;
    padding: 30px 20px;
    border-bottom: 2px solid rgba(56, 189, 248, 0.2);
}

header h1 {
    font-size: 28px;
    margin-bottom: 6px;
}

header p {
    color: var(--subtexto);
    margin-bottom: 20px;
}

nav {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
}

button {
    background-color: var(--cartao);
    color: var(--texto);
    border: 1px solid var(--destaque);
    padding: 10px 18px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
}

button:hover, button.aba.ativa {
    background-color: var(--destaque);
    color: #ffffff;
}

main {
    max-width: 900px;
    margin: 30px auto;
    padding: 0 20px;
}

.conteudo {
    display: none;
}

.conteudo.ativo {
    display: block;
}

h2 {
    margin-bottom: 20px;
    border-left: 4px solid var(--destaque);
    padding-left: 12px;
}

.grade {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
}

.card, .artigo-box, .jogo-box {
    background-color: var(--cartao);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
}

.card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
}

.card-texto {
    padding: 20px;
}

.tag {
    display: inline-block;
    background-color: rgba(56, 189, 248, 0.15);
    color: var(--destaque);
    font-size: 12px;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 12px;
    margin-bottom: 10px;
}

.card h3, .artigo-box h3 {
    margin-bottom: 10px;
}

.card p, .artigo-box p {
    color: var(--subtexto);
    margin-bottom: 14px;
}

.artigo-box {
    padding: 24px;
}

.artigo-box img {
    width: 100%;
    max-height: 280px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 18px;
}

.escondido {
    display: none;
}

.jogo-box {
    padding: 30px;
    text-align: center;
}

.controles-jogo {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin: 20px 0;
    flex-wrap: wrap;
}

input[type="number"] {
    padding: 10px;
    font-size: 16px;
    width: 110px;
    border-radius: 8px;
    border: 1px solid var(--destaque);
    background-color: var(--fundo);
    color: var(--texto);
    text-align: center;
}

#feedback-jogo {
    font-size: 18px;
    font-weight: bold;
    color: var(--destaque);
    margin-bottom: 10px;
}

.placar {
    color: var(--subtexto);
    font-size: 14px;
}

