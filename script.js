// Array de atletas
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calcularMediaAtletas(atletas) {

  atletas.forEach((atleta) => {

    // Cria uma cópia do array de notas para não alterar o array original
    let notasParaMedia = [...atleta.notas]

    // Pegar a nota maior e menor do atleta
    let notaMaior = Math.max(...notasParaMedia)
    let notaMenor = Math.min(...notasParaMedia)

    // Removendo a maior e menor nota da cópia da array
    notasParaMedia.splice(notasParaMedia.indexOf(notaMaior), 1)
    notasParaMedia.splice(notasParaMedia.indexOf(notaMenor), 1)

    // Calculando a soma das notas
    let soma = notasParaMedia.reduce((acumulador, notaAtual) => {
      return acumulador + notaAtual
    }, 0)

    // Calcula a média válida
    let media = soma / notasParaMedia.length

    // Exibe no console o nome do atleta, suas notas originais e a média válida
    console.log(`Atleta: ${atleta.nome}
Notas Obtidas: ${atleta.notas.join(", ")}
Média Valida: ${media.toFixed(2)}`)
    console.log("-----------")
  })

}

// Chama a função passando o array de atletas
calcularMediaAtletas(atletas)

