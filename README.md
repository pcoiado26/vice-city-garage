# Vice City Garage

Catálogo pessoal e público da coleção de veículos do GTA VI. Projeto estático, sem backend, preparado para GitHub Pages.

## Estrutura

- `index.html`: página inicial e catálogo.
- `vehicle.html`: ficha individual de cada veículo.
- `data/vehicles.json`: fonte de dados editável.
- `assets/vehicles/`: fotografias e imagens dos veículos.
- `css/`: estilos.
- `js/`: carregamento, filtros e fichas.

## Visualizar localmente

Como o site usa `fetch()` para ler o JSON, abra com um servidor local (não diretamente pelo `file://`).

Com Python instalado, dentro da pasta do projeto:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub, por exemplo `vice-city-garage`.
2. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
3. No GitHub, entre em **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação. O endereço será semelhante a `https://SEU-USUARIO.github.io/vice-city-garage/`.

## Como cadastrar ou editar um veículo

Edite `data/vehicles.json`. Cada veículo é um objeto dentro da lista.

Campos principais:
- `id`: identificador único, sem espaços (usado no endereço da ficha).
- `name`: nome exibido.
- `brand` e `reference`: marca fictícia e referência real/inspiração.
- `owner`: Jason, Lucia ou Compartilhado.
- `category`: categoria usada nos filtros.
- `status`: use `Adquirido` ou `Desejado`.
- `description`: resumo exibido no card e na ficha.
- `story`: histórico / contexto.
- `specs`: características da ficha técnica.
- `modifications`: lista de modificações.
- `images`: caminhos das imagens, na ordem desejada.
- `featured`: campo reservado para futuras melhorias.

### Adicionar fotografias

1. Coloque as imagens na pasta `assets/vehicles/` (pode criar uma subpasta para cada veículo).
2. Prefira JPG ou WebP, em formato horizontal, com boa resolução e tamanho otimizado.
3. Atualize o campo `images` no JSON, por exemplo:

```json
"images": [
  "assets/vehicles/elegy-1990/frente.webp",
  "assets/vehicles/elegy-1990/lateral.webp"
]
```

A primeira imagem é usada como capa. Não use caminhos do seu computador, apenas caminhos relativos dentro do projeto.

## Observações

- O site é público: qualquer pessoa com o endereço poderá ver os veículos e as imagens.
- A administração por JSON é feita editando o arquivo e enviando as alterações ao GitHub. Não existe formulário de edição no site.
- As imagens iniciais são placeholders ilustrativos em SVG. Substitua-as por capturas próprias do jogo conforme a coleção evoluir.
- O projeto é um fã-site não oficial e não possui afiliação com a Rockstar Games.
