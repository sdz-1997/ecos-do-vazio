# Ecos do Vazio

Jogo 3D de **survival horror psicológico em primeira pessoa** construído **100% de forma procedural** com **Three.js** e **Web Audio API** — zero Blender, zero arquivos `.glb`/`.gltf`/`.obj`, zero texturas ou áudios externos.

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

## Os 5 Arquétipos Creepypasta Procedurais

Treze entidades patrulham e caçam pela floresta, todas esculpidas, animadas e sonorizadas **100% em código**. Cada uma é uma malha orgânica única com esqueleto próprio:

1. **O Homem Esguio** (`slender` ×3) — Presença alta e silenciosa que persegue sob a névoa e pune olhares prolongados.
2. **O Rastreador Pálido** (`rake` ×3) — Predador curvado e veloz, vulnerável a golpes e aparas no tempo certo.
3. **Titã das Sirenes** (`siren` ×2) — Colosso com duas sirenes giratórias e feixes de varredura que ressoam pela floresta.
4. **O Sorridente** (`smile` ×3) — Figura encapuzada com máscara luminescente atraída por ruídos e passos apressados.
5. **Observador sem Olhos** (`eyeless` ×2) — Vigilante mascarado que reage à presença do jogador na escuridão.

---

## Arquitetura Procedural (Zero Blender / Zero GLB)

- **Materiais PBR gerados na GPU**: casca, tábuas, telhas, pedra, musgo, lama, pele, carne, tecido e ferrugem nascem de receitas GLSL no carregamento, com cor, rugosidade, normal e relevo.
- **Floresta viva**: pinheiros com três níveis de detalhe, grama e samambaias animadas pelo vento, trilhas ligando o casebre aos marcos e neblina que acumula nos vales.
- **Dez marcos únicos**: cada fragmento está num lugar construído à mão, do poço ao círculo de pedras suspensas.
- **Criaturas e mãos esculpidas**: funções de distância (SDF) viram malhas orgânicas com pesos de esqueleto calculados automaticamente.
- **Som sintetizado amostra por amostra**: passos, madeira, vento, grilos, gargantas e a sirene são modelados fisicamente num worker e tocados em 3D, com eco de mata e de casa.
- **Título talhado**: as letras são cortes de faca desenhados em canvas, não uma fonte.
- **Imagem final**: HDR, luz volumétrica da lua e da lanterna, oclusão de ambiente, bloom e correção de cor que acompanha a corrupção do mundo.
- **Web Audio API**: vento, drones, passos, batimentos, sirene, impactos e Pulso Astral sintetizados sem arquivos de áudio.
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
