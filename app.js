let vitorias = 222;
let derrotas = 7;

let resultado = sistemaDoJogo(vitorias, derrotas)
let rankJogador = '';

sistemaDoJogo();
sistemaDeRank();

function sistemaDoJogo(a , b) {
    return a - b;
}

function sistemaDeRank(){
    const ranksDisponiveis = ['Ferro', 'Bronze', 'Prata', 'Ouro', 'Platina', 'Diamante', 'Imortal'];

    if(resultado <= 10){
        rankJogador = ranksDisponiveis[0];
    } else if (resultado >= 11 && resultado <= 20) {
        rankJogador = ranksDisponiveis[1];
    } else if (resultado >= 21 && resultado <= 30) {
        rankJogador = ranksDisponiveis[2];
    } else if (resultado >= 31 && resultado <= 40) {
        rankJogador = ranksDisponiveis[3];
    } else if (resultado >= 41 && resultado <= 50) {
        rankJogador = ranksDisponiveis[4];
    } else if (resultado >= 51 && resultado <= 60) {
        rankJogador = ranksDisponiveis[5];
    } else {
        rankJogador = ranksDisponiveis[6];
    }
}

console.log(`O Jogador tem ${resultado} pontos em Vitórias e está no nível: ${rankJogador}!`);