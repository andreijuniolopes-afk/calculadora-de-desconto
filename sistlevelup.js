// Estado do personagem
let player = {
    level: 1,
    xp: 0,
    xpParaUpar: 100
};

// Função ganhar XP
function ganharXP(valor) {
    player.xp += valor;

    console.log("Ganhou " + valor + " XP");
    console.log("XP atual: " + player.xp);

    verificarLevelUp();
}

// Função verificar level up
function verificarLevelUp() {
    while (player.xp >= player.xpParaUpar) {
        player.xp -= player.xpParaUpar;
        player.level++;
        player.xpParaUpar *= 2;

        console.log("LEVEL UP!");
        console.log("Novo Level: " + player.level);
        console.log("XP restante: " + player.xp);
        console.log("XP para próximo level: " + player.xpParaUpar);
    }
}
