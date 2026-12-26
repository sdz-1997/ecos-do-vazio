# Ecos do Vazio

Jogo 3D de **survival horror psicológico em primeira pessoa** construído **100% de forma procedural** com **Three.js** e **Web Audio API** — zero Blender, zero arquivos `.glb`/`.gltf`/`.obj`, zero texturas ou áudios externos.

## Jogar Agora

**[https://sdz-1997.github.io/ecos-do-vazio/](https://sdz-1997.github.io/ecos-do-vazio/)**

---

## História

Você foi abduzido e abandonado no meio de uma floresta enluarada (`280×280`), sem memória de como chegou ali. Logo ao norte, sob a luz da lua cheia, há um **Casebre** onde você pode recuperar uma **Lanterna Tática**, um **Facão Enferrujado** (5 golpes antes de quebrar), uma **Pedra de Amolar**, uma bateria reserva e páginas de um diário deixado por quem veio antes.

Seu objetivo é explorar os dez marcos sombrios da floresta e reunir os **10 Fragmentos do Artefato** para reabrir o **Portal do Vazio** ao norte. A cada fragmento coletado, o véu da realidade se rasga e revela *The Void* — o corredor instável entre o **Céu**, a **Terra**, o **Purgatório** e o **Inferno**:

1. **Floresta Enluarada** (0–2 fragmentos) — *A névoa observa em silêncio.*
2. **Fissura do Purgatório** (3–5 fragmentos) — *O céu começa a sangrar cinzas.*
3. **Entre o Céu e o Inferno** (6–8 fragmentos) — *A floresta já não obedece ao tempo.*
4. **Limiar do Vazio** (9 fragmentos) — *Resta apenas um eco antes da ruptura.*
5. **THE VOID** (10 fragmentos) — *O portal se abriu. Atravesse agora.*

---

## Controles

| Tecla / Ação | Função |
| --- | --- |
| `W` `A` `S` `D` | Mover |
| `Mouse` / arrastar / `Setas` | Olhar ao redor (com suporte a Pointer Lock e fallback por arraste/setas) |
| `Shift` | Correr |
| `C` / `Ctrl` | Agachar (furtividade) |
| `Space` | Pular |
| `E` | Interagir (coletar itens, fragmentos, pedra de amolar e ler notas) |
| `F` | Ligar / desligar lanterna |
| `Q` | Pulso Astral (revela a direção dos ecos por um instante, consome sanidade) |
| `Clique Esquerdo` / `J` | Golpear / aparar com o Facão Enferrujado |
| `Esc` | Pausar / fechar nota de lore |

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
