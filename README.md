# Ecos do Vazio

Jogo 3D de **survival horror psicológico em primeira pessoa** feito com **Three.js** e **Web Audio API**: mata com fotos e modelos escaneados de domínio público, gravações reais e criaturas esculpidas em código.

## Jogar Agora

**[https://sdz-1997.github.io/ecos-do-vazio/](https://sdz-1997.github.io/ecos-do-vazio/)**

---

## História

Você acorda numa mata onde não amanhece. Tem uma casa ali na frente, com luz acesa, e em cima da mesa alguém deixou uma lanterna, um facão que aguenta cinco golpes e um bilhete assinado por Dirceu.

Atrás da casa tem um arco de pedra com dez buracos. Os dez pedaços estão espalhados pela mata, cada um num lugar que alguém construiu e abandonou. A cada pedaço que volta, o chão abre mais um pouco e o céu piora. Com os dez, o arco mostra uma estrada.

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
| `Clique Esquerdo` / `J` | Golpear / aparar com o Facão Enferrujado |
| `Esc` | Pausar / guardar o bilhete |

---

## Os 5 Arquétipos Creepypasta

Treze entidades patrulham e caçam pela floresta, todas esculpidas e animadas em código. Cada uma é uma malha orgânica única com esqueleto próprio:

1. **O Homem Esguio** (`slender` ×3) — Presença alta e silenciosa que persegue sob a névoa e pune olhares prolongados.
2. **O Rastreador Pálido** (`rake` ×3) — Predador curvado e veloz, vulnerável a golpes e aparas no tempo certo.
3. **Titã das Sirenes** (`siren` ×2) — Colosso com duas sirenes giratórias e feixes de varredura que ressoam pela floresta.
4. **O Sorridente** (`smile` ×3) — Figura encapuzada com máscara luminescente atraída por ruídos e passos apressados.
5. **Observador sem Olhos** (`eyeless` ×2) — Vigilante mascarado que reage à presença do jogador na escuridão.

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
```

Os arquivos gerados em `dist/` usam caminhos relativos (`./assets/...`), prontos para hospedagem estática como GitHub Pages.

Fotos, modelos e gravações estão creditados em [`src/assets/CREDITS.md`](src/assets/CREDITS.md).
