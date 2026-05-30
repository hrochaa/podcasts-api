# Podcast Manager

## Descrição

Um app ao estilo netflix, aonde possa centralizar diferntes episódios de podcasts separados por categoria

## Domínio

Podcasts feitos em vídeo

### Features

- Listar os episódios podcasts em sessões de categorias
    - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

### Como vou implementar: 
    Retornar em uma api o nome do podcast, nome do episódio, imagem de capa, link

```js
{
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId:"4KDGTdiOV4I",
    cover: "",
    link: "https://www.youtube.com",
    category: ["saúde", "esporte", "bodybuilder"]
}
```