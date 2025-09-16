function ValidarCampo() {
    let texto = document.getElementById('textoInformativo');
    let qtde = parseInt(document.getElementById('qtdeVezes').value);
    let textoMartriz = document.getElementById('textoMatriz');
    let vetor = [];
    let somaVetor = 0;
    let contador = 0;
    let numeroMaior;
    let numeroMenor;
    let matriz = []

    if (qtde <= 0) {

        texto.innerText = "Quantidade  inválida";
        document.getElementById('qtdeVezes').focus();

        return false

    } else {


        for (let i = 0; i < qtde; i++) {

            vetor[i] = parseInt(prompt("Favor informe o " + (i + 1) + "° número: "));

        }

        numeroMaior = vetor[0];
        numeroMenor = vetor[0];

        for (let i = 0; i < qtde; i++) {

            if (numeroMenor > vetor[i]) {

                numeroMenor = vetor[i];
            }

            if (numeroMaior < vetor[i]) {

                numeroMaior = vetor[i];

            }
            somaVetor += vetor[i];
            contador++;
        }

        for (let i = 0 ; i < 2; i++) {

            matriz[i] = []
            for (let c = 0; c < 2; c++) {

                matriz[i][c] = i + 1;
                if (i == 2) {
                    matriz[i][c] = matriz[i][c] * 2;

                }
            }

        }
        console.log(matriz)

        texto.innerText = `Vetor:${vetor}\nMaior número: ${numeroMaior}\n Menor número: ${numeroMenor}\n Qtde de valores inseridos: ${qtde}\n Soma: ${somaVetor}\n Média: ${somaVetor / contador}`;

        textoMartriz.innerText = `${matriz[0]}\n${matriz[1]}`;

        return false;
    }



}