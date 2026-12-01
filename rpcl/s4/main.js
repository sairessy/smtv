const questions = [
    {
        id: '',
        pts: 12,
        question: `Uma StartUp começa seu primeiro ano de actividade com ${rndInt(2000)} clientes e cresce a uma taxa anual de ${12+rndInt(12)}%.`,
        ls: [
            `Quantos clientes estima-se para os próximos ${2 + rndInt(5)} anos?`,
            `Quanto tempo será necessário para que a empresa atinja um milhão de clientes?`,
            `Qual seria a quantidade de clientes em uma década se a taxa de crescimento fosse o dobro?`

        ],
        img: ``
    },
    {
        id: '',
        pts: 8,
        question: `Suponha que o número de peças produzidas diariamente por cada funcionaário numa empresa seja dado por \\(x(t)=\\log_{2}^{t}+\\log_{2}^{2t-1}\\), ao fim de quanto tempo a cada funcionário passará a produzir 7 peças diariamente?`,
        img: ``
    },
];

let qs = '';

for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    qs += `<li><p>(${q.pts} v.) ${q.question}</p>${q.img || ''}</li>`;

    let _ls = '';
    if (q.ls) {
        for (const l of q.ls) {
            console.log(q.gaps);
            _ls += `<li><p style="margin-bottom: ${q.gaps ? q.gaps[0] : 270}px;">${l}</p></li>`;
        }
    }

    if (_ls) {
        qs += `<ol>${_ls}</ol>`;
    }
}

const el = document.querySelector('ol');
el.innerHTML = qs;

// MathJax.typesetPromise([el]);

function generatePDF() {
    const element = document.querySelector('body');
    const nome_std = document.querySelector('input').value;

    html2pdf()
        .from(element)
        .save(nome_std + '-RPCL_S4' + '.pdf');
}

document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    document.querySelector('button').style.display = 'none';
    generatePDF();
});