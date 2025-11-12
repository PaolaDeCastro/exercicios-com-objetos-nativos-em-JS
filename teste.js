let alunos = [
  { nome: "Ana", notas: [8, 7.5, 9] },
  { nome: "Bruno", notas: [6, 8, 7] },
  { nome: "Carla", notas: [10, 9.5, 9] }
];

// Usando map para criar um novo array com a média
let alunosComMedia = alunos.map(function(aluno) {
  // Calcula a média das notas
  let soma = aluno.notas.reduce(function(total, nota) {
    return total + nota;
  }, 0);

  let media = soma / aluno.notas.length;

  // Retorna um novo objeto com a nova propriedade 'media'
  return {
    nome: aluno.nome,
    notas: aluno.notas,
    media: media
  };
});

console.log(alunosComMedia);
