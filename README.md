# Ecos do Vazio

Jogo 3D de **survival horror psicológico em primeira pessoa** feito com **Three.js** e **Web Audio API**: mata com fotos e modelos escaneados de domínio público, gravações reais e criaturas esculpidas em código.

## Jogar Agora

**[https://sdz-1997.github.io/ecos-do-vazio/](https://sdz-1997.github.io/ecos-do-vazio/)**

---

## História

Seu pai sumiu em agosto de 2004, atrás do cachorro. Sua mãe foi atrás dele e também não voltou. Ontem de madrugada o telefone tocou, e era a voz dela pedindo pra você vir até o poste do fim da estrada. Você veio.

Tem uma casa ali na frente, com luz acesa, e em cima da mesa seu pai deixou uma lanterna, um facão que aguenta cinco golpes e um bilhete. Atrás da casa tem um arco de pedra com dez buracos. Os dez pedaços estão espalhados pela mata. A cada um que volta, o chão abre mais um pouco e o céu piora.

Quem morre ali acorda no poste de novo, com tudo o que achou, e esquece alguma coisa. São cinco lembranças. Os bilhetes e os cartazes de desaparecido dizem quem eram aquelas coisas e o que cada uma não suporta. O final muda conforme quem você fizer lembrar.

Jogue de fone. Os grilos param quando tem alguma coisa perto.

---

## Controles

| Tecla / Ação | Função |
| --- | --- |
| `W` `A` `S` `D` | Mover |
| `Mouse` / arrastar / `Setas` | Olhar ao redor (com suporte a Pointer Lock e fallback por arraste/setas) |
| `Shift` | Correr |
| `C` / `Ctrl` | Agachar (furtividade) |
| `Space` | Pular |
| `E` | Pegar, ler, afiar |
| `F` | Ligar / desligar lanterna |
| `Q` | Pulso: mostra o que está em volta por um instante e custa lucidez |
| `1` | Atadura: cura |
| `2` | Calmante: devolve lucidez |
| `3` | Garrafa: arremessa, e o barulho atrai quem estiver perto |
| `4` | Sinalizador: ninguém que enxerga chega perto enquanto queima |
| `5` | Caixinha de música, quando achar |
| `Tab` | Mostrar o que tem no bolso |
| `Clique Esquerdo` / `J` | Golpear / aparar com o Facão Enferrujado |
| `Esc` | Pausar / guardar o bilhete |

---

## Os 5 Arquétipos Creepypasta

Treze criaturas, todas esculpidas e animadas em código. Elas enxergam (troncos e escuridão tapam a visão), ouvem, seguem rastro, lembram onde viram você pela última vez, procuram em volta e desistem. Um diretor decide quantas podem caçar ao mesmo tempo e quando a mata dá um respiro, e repara nos seus hábitos.

1. **O Homem Esguio** (`slender` ×3): só anda quando você não está olhando. Olhar também cobra.
2. **O Rastreador Pálido** (`rake` ×3): segue rastro, dá a volta pelo escuro e ataca de lado. Recua da luz na cara.
3. **Titã das Sirenes** (`siren` ×2): enxerga longe, passa por cima do que segura os outros e chama quem estiver perto.
4. **O Sorridente** (`smile` ×3): vem atrás de passo corrido e de qualquer barulho.
5. **Observador sem Olhos** (`eyeless` ×2): não vê nada. Ouve. Existe um jeito de lidar com os dois, e não é o facão.

O casebre é seguro, mas não por muito tempo: quem fica lá dentro começa a ouvir batida na porta.

No menu e na pausa dá pra ajustar o **volume** (fica guardado) e trocar **Sustos fortes** por **Sustos leves**.

---

## Como é Feito

- **Mata de verdade**: cascas, folhas, barro, pedras, tocos, troncos e galhos vêm de fotos e escaneamentos CC0 do Poly Haven. Milhares de folhas secas em 3D acompanham o jogador.
- **Fogo e neblina**: tochas marcam as trilhas, e o ar úmido em volta de cada chama é calculado pela imagem final.
- **Câmera de mão**: curva de lente, borda macia, desfoque de movimento e grão, como uma filmadora barata no limite da luz.
- **Gravações reais**: passos nas folhas, grilos, coruja, vento, fogo, madeira, sirene e as gargantas das criaturas são gravações CC0, tocadas em 3D com eco de mata e de casa. O que não existe para gravar é sintetizado.
- **Dez marcos únicos**: cada pedaço do arco está num lugar construído à mão.
- **Criaturas e mãos esculpidas**: funções de distância (SDF) viram malhas orgânicas com esqueleto.
- **Orçamento de renderização**: menos de 80 draw calls, com sombras e pós-processamento incluídos. A resolução interna se ajusta sozinha quando o FPS cai.

---

## Desenvolvimento Local

Pré-requisitos: Node.js 18+ e npm.

```bash
# Instalar dependências e iniciar servidor de desenvolvimento
npm install && npm run dev

# Gerar build de produção (saída em ./dist)
npm run build

# Testes E2E (requer o pacote playwright)
npm test
npm test -- caca   # só um: casebre, combate, portal, caca, bolso ou sustos
```

Os arquivos gerados em `dist/` usam caminhos relativos (`./assets/...`), prontos para hospedagem estática como GitHub Pages.

Fotos, modelos e gravações estão creditados em [`src/assets/CREDITS.md`](src/assets/CREDITS.md).
