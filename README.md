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

Treze entidades patrulham e caçam pela floresta, todas modeladas, texturizadas (`CanvasTexture`), animadas (`SkinnedMesh`) e sonorizadas **100% em código**:

1. **O Homem Esguio** (`slender` ×3) — Presença alta e silenciosa que persegue sob a névoa e pune olhares prolongados.
2. **O Rastreador Pálido** (`rake` ×3) — Predador curvado e veloz, vulnerável a golpes e aparas no tempo certo.
3. **Titã das Sirenes** (`siren` ×2) — Colosso com duas sirenes giratórias e feixes de varredura que ressoam pela floresta.
4. **O Sorridente** (`smile` ×3) — Figura encapuzada com máscara luminescente atraída por ruídos e passos apressados.
5. **Observador sem Olhos** (`eyeless` ×2) — Vigilante mascarado que reage à presença do jogador na escuridão.

---

## Arquitetura Procedural (Zero Blender / Zero GLB)

- **Three.js + Vite (ES Modules)**: floresta instanciada (`InstancedMesh`), terreno com ruído fractal (`fbm`), Casebre interativo, lua cheia/eclipse, Portal do Vazio e sistema de partículas.
- **Shaders GLSL e `CanvasTexture`**: casca de árvore, tábuas, ferro enferrujado, máscaras das entidades, desgaste do facão, halo lunar e vórtice do portal gerados em tempo de execução.
- **Web Audio API Procedural**: vento, drones atmosféricos, passos, batimentos cardíacos, zumbido de sirene, impactos e Pulso Astral sintetizados sem arquivos de áudio.
- **Orçamento de renderização**: `< 80` draw calls em gameplay ativo.

---

## Desenvolvimento Local

Pré-requisitos: Node.js 18+ e npm.

```bash
# Instalar dependências e iniciar servidor de desenvolvimento
npm install && npm run dev

# Gerar build de produção (saída em ./dist)
npm run build
```

Os arquivos gerados em `dist/` usam caminhos relativos (`./assets/...`), prontos para hospedagem estática como GitHub Pages.
