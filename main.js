const alunos = [
    { nome: 'Karol', nota: 10 },
    { nome: 'Paulo', nota: 5 },
    { nome: 'Amanda', nota: 8 }
];

const alunosAprovados = alunos.filter(aluno => aluno.nota >= 6);

console.log(alunosAprovados);