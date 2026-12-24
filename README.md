# A Fuga do Flagra

Jogo estático HTML5 Canvas + JavaScript puro. **Não precisa de build, backend, banco de dados, Node.js ou PHP.**

## Publicação rápida

Envie/publice o conteúdo desta pasta mantendo a estrutura de diretórios. O arquivo `index.html` deve ficar na raiz pública do site.

### Cloudflare Pages (recomendado)
1. Crie um repositório GitHub com o conteúdo desta pasta ou faça upload direto pelo painel do Cloudflare Pages.
2. Em Pages, escolha **Create a project** e conecte o repositório (ou use Direct Upload).
3. Como não há etapa de build:
   - Build command: deixe vazio.
   - Build output directory: `/` (raiz do projeto) ou `.` conforme a interface.
4. Publique. O `index.html` será servido como página inicial.
5. O arquivo `_headers` aplica cabeçalhos estáticos no Cloudflare Pages.

### GitHub Pages
1. Envie todos os arquivos para a raiz do repositório (ou para a pasta configurada como origem do Pages).
2. Em **Settings → Pages**, selecione a branch e a pasta (`/` ou `/docs`, conforme onde colocou os arquivos).
3. Salve e aguarde a publicação.
4. O `.nojekyll` evita que o GitHub Pages ignore arquivos/pastas por regras do Jekyll.
5. O projeto usa caminhos relativos (`./...`), então funciona também em URL de projeto, por exemplo `usuario.github.io/repositorio/`.

### InfinityFree
1. Crie o site e abra o gerenciador de arquivos ou conecte por FTP.
2. Envie **o conteúdo** desta pasta para `htdocs/` (não envie apenas o ZIP).
3. Confirme que `index.html` está diretamente dentro de `htdocs/`, e que `src/` também está dentro de `htdocs/`.
4. Acesse o domínio do site por HTTPS.
5. Se os módulos JavaScript forem recusados, verifique se o servidor entrega arquivos `.js` com MIME type `text/javascript` ou `application/javascript`. ES Modules exigem MIME type JavaScript correto e não funcionam se o servidor os entregar como `text/plain`.

## Testar localmente
Como o projeto usa ES Modules, não abra por `file://`. Use qualquer servidor HTTP estático, por exemplo:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Controles
- Espaço, seta para cima ou toque: pular (pulo duplo).
- Seta para baixo ou S: deslizar.
- Esc: pausar/continuar.
- Botão ↻: alternar rotação manual.

## Estrutura
- `src/core/`: ciclo, atualização, renderização, interface, orientação e áudio.
- `src/data/`: dados das 30 fases.
- `src/assets/`: sprites SVG embutidos.
- `src/utils/`: utilitários.

## Compatibilidade
- Requer navegador moderno com suporte a Canvas 2D, ES Modules, `localStorage` e JavaScript.
- Tela cheia e bloqueio em paisagem são solicitados após o toque em **Iniciar**; o navegador/dispositivo pode negar essas APIs.
- O jogo é inteiramente client-side. Pontuação e recorde ficam no `localStorage` do navegador/dispositivo.


### Personagem perseguidora
A perseguidora usa seis quadros PNG com transparência em `assets/chaser/`, recortados do spritesheet fornecido e animados em loop durante a partida. Os quadros mantêm proporção e altura visual consistentes. Mantenha essa pasta junto com os arquivos do jogo ao publicar no GitHub Pages, Cloudflare Pages ou InfinityFree.
