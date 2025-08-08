let divElemento = document.querySelector(".status"),
    tabelaElemento = document.querySelector("table"),
    scoreXEl = document.getElementById("scoreX"),
    scoreOEl = document.getElementById("scoreO"),
    confetti = document.getElementById("confetti");

let Game = {
    scoreX: 0,
    scoreO: 0,
    nextStartingPlayer: 'X', // novo: alterna entre 'X' e 'O' a cada partida

    start() {
        this.field = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];
        this.currentPlayer = this.nextStartingPlayer;
        this.nextStartingPlayer = this.nextStartingPlayer === 'X' ? 'O' : 'X'; // alterna o próximo a começar
        this.isFinished = false;
        this.round = 0;
        this.render();
    },

    nextPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    },

    selfField(linha, coluna) {
        if (!this.isFinished && this.field[linha][coluna] === '') {
            this.field[linha][coluna] = this.currentPlayer;
            this.round++;
            this.render();

            let ganhador = this.isGameOver();
            if (ganhador) {
                this.isFinished = true;

                if (ganhador === 'X') this.scoreX++;
                else if (ganhador === 'O') this.scoreO++;

                this.render();
                this.showConfetti();
            } else {
                this.nextPlayer();
                this.render();
            }
        }
    },

    isGameOver() {
        const f = this.field;

        for (let i = 0; i < 3; i++) {
            if (f[i][0] && f[i][0] === f[i][1] && f[i][1] === f[i][2]) return f[i][0];
            if (f[0][i] && f[0][i] === f[1][i] && f[1][i] === f[2][i]) return f[0][i];
        }

        if (f[0][0] && f[0][0] === f[1][1] && f[1][1] === f[2][2]) return f[0][0];
        if (f[0][2] && f[0][2] === f[1][1] && f[1][1] === f[2][0]) return f[0][2];

        if (this.round === 9) return "Deu velha, malandro!";
        return null;
    },

    render() {
        const ganhador = this.isGameOver();
        divElemento.textContent = ganhador && ganhador !== "Deu velha, malandro!"
            ? `🏆 Ganhador: ${ganhador}`
            : ganhador === "Deu velha, malandro!"
                ? "⚠️ Deu velha, malandro!"
                : `🎯 Jogador Atual: ${this.currentPlayer}`;

        scoreXEl.textContent = this.scoreX;
        scoreOEl.textContent = this.scoreO;

        let template = '';
        this.field.forEach((linha, linhaIndex) => {
            template += "<tr>";
            linha.forEach((coluna, colunaIndex) => {
                template += `<td onclick="Game.selfField(${linhaIndex}, ${colunaIndex})">${coluna}</td>`;
            });
            template += "</tr>";
        });
        tabelaElemento.innerHTML = template;
    },

    showConfetti() {
        confetti.style.display = "block";
        confetti.classList.add("active");

        setTimeout(() => {
            confetti.style.display = "none";
            confetti.classList.remove("active");
        }, 1000);
    }
};

Game.start();
