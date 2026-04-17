let alunos = [];

function adicionarAluno() {
    const nome = document.getElementById('nomeAluno').value.trim();
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);

    if (!nome || isNaN(nota1) || isNaN(nota2)) {
        alert('Preencha todos os campos!');
        return;
    }

    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        alert('Notas entre 0 e 10.');
        return;
    }

    alunos.push({
        nome: nome,
        nota1: nota1,
        nota2: nota2,
        media: (nota1 + nota2) / 2
    });

    document.getElementById('nomeAluno').value = '';
    document.getElementById('nota1').value = '';
    document.getElementById('nota2').value = '';
    mostrar();
}

function mostrar() {
    const lista = document.getElementById('listaAlunos');
    let html = '';

    for (let i = 0; i < alunos.length; i++) {
        const aluno = alunos[i];
        const mediaText = aluno.media.toFixed(2);
        const situacao = aluno.media >= 7 ? 'Aprovado' : 'Reprovado';
        const classe = aluno.media >= 7 ? 'aprovado' : 'reprovado';

        html += '<div class="card">'
            + '<strong>' + aluno.nome + '</strong>'
            + '<div class="info">Nota 1: ' + aluno.nota1 + '</div>'
            + '<div class="info">Nota 2: ' + aluno.nota2 + '</div>'
            + '<div class="info">Média: ' + mediaText + '</div>'
            + '<span class="status ' + classe + '">' + situacao + '</span>'
            + '<button class="delete" onclick="deletarAluno(' + i + ')">Remover</button>'
            + '</div>';
    }

    lista.innerHTML = html || '<div class="empty">Nenhum aluno cadastrado ainda...</div>';

    const top = document.getElementById('melhoresAlunos');
    let htmlTop = '';
    let count = 0;

    for (let i = 0; i < alunos.length && count < 5; i++) {
        if (alunos[i].media === 10) {
            count++;
            htmlTop += '<div class="card">'
                + '<strong>#' + count + ' - ' + alunos[i].nome + '</strong>'
                + '<div class="info">Nota 1: ' + alunos[i].nota1 + '</div>'
                + '<div class="info">Nota 2: ' + alunos[i].nota2 + '</div>'
                + '<div class="info">Média: ' + alunos[i].media.toFixed(2) + '</div>'
                + '</div>';
        }
    }

    top.innerHTML = htmlTop || '<div class="empty">Aguardando alunos com nota 10...</div>';
}

function deletarAluno(index) {
    alunos.splice(index, 1);
    mostrar();
}