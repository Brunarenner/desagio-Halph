# 🔨 Detona Ralph - O Jogo que Vai Detonar o Seu Dedo! 💥



Ei! Lembra daquele clássico de arcade de **"Acertar o Rato"**? Esquece o rato! Aqui, o vilão é o **Ralph**!

Este é um clone do famoso *Whac-A-Mole* feito 100% com as ferramentas da web. Prepare seu dedo, porque o Ralph vai aparecer em 9 janelas aleatórias e você tem que ser **RÁPIDO** para conseguir a maior pontuação em 60 segundos!

---

## 🕹️ O Que Faz Essa Belezura Rodar?

Tudo o que você precisa para criar a sua própria máquina de fliperama:

* **HTML5:** A estrutura raiz, onde a gente colocou o placar, o tempo e os 9 buracos (ou janelas, no caso do Ralph!)
* **CSS3:** A mágica do visual! Deixou tudo com cara de **arcade retrô** (com a fonte irada 'Press Start 2P') e fez o Ralph aparecer e sumir.
* **JavaScript (Puro!):** O cérebro do jogo! Ele que conta o tempo, atualiza seu **score** e manda o Ralph se teletransportar a cada segundo.

---

## 🔥 As Regras do Jogo (Seja Rápido!)

A lógica é simples, mas o desafio é grande:

* **Tempo Limite:** Você tem **10 segundos** para provar que é o melhor batedor de Ralph do bairro.
* **Velocidade Média:** O Ralph aparece em um novo quadrado a cada **1 segundo**.
* **Bateu, Ganhou:** Acertou o Ralph? **PLIM!** Um ponto pra você e um som de "hit" pra dar aquela satisfação!
* **Fim de Jogo:** Quando o cronômetro zerar, a festa acaba e um **alert** te mostra o seu placar final.

---

## 💻 Como Instalar Essa Máquina (Sem Fichas!)

Quer rodar o jogo na sua máquina e dar uma espiada no código? É moleza:

1.  **Chama o Git (Clonar o Repositório):**
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    ```

2.  **Entra na Pasta:**
    ```bash
    cd detona-ralph
    ```

3.  **Abre o Jogo:**
    É só dar um duplo clique no arquivo `index.html`!
    **(Dica do Dev: Use uma extensão como o Live Server no VS Code. Facilita a vida e evita problemas de carregamento de áudio/imagem local!)**

---

## 🔮 Quer Deixar o Jogo Mais Detonante? (Sugestões!)

O jogo tá funcionando redondinho, mas se você quiser se aventurar no código e turbinar a experiência, aqui estão umas ideias:

1.  **Vidas de Verdede:** Aquele `<h2>X3</h2>` no HTML precisa funcionar de verdade! Implemente a lógica para o jogador perder uma vida se **CLICAR NO VAZIO**.
2.  **Modo HARDCORE:** Diminua o `gameVelocity` (o tempo que o Ralph aparece) toda vez que o jogador atingir 10 ou 20 pontos. O desafio tem que aumentar!
3.  **Feedback Visual:** Faça a tela dar um **"mini-shake"** ou o quadrado brilhar quando o Ralph for acertado para dar mais impacto ao *hit*!
4.  **Botão "JOGAR DE NOVO":** Chega de dar F5! Crie um botão decente para reiniciar a partida depois do *Game Over*.

---

## 🤝 Colaboração

Achou um bug (ou, como a gente chama aqui, um "glitch")? Tem uma ideia insana para deixar o jogo mais legal? **Manda brasa!** Contribuições são super bem-vindas.

---

## 📜 Licença

© 2024 - Projeto sob licença **MIT**. Sinta-se à vontade para usar, modificar e detonar por aí.
