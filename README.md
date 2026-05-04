 🎵 Desafio iFood - Sugestor de Playlists por Clima

API REST desenvolvida como parte do processo seletivo para Engenharia de Software . O sistema sugere gêneros musicais e playlists baseando-se na temperatura atual de uma cidade informada pelo usuário.

---

## 🚀 Tecnologias Utilizadas

- **Node.js** (Ambiente de execução)
- **TypeScript** (Tipagem estática e produtividade)
- **Express** (Framework para criação de rotas HTTP)
- **Axios** (Cliente HTTP para consumo da API externa de clima)
- **TSX** (Execução rápida de arquivos TypeScript em desenvolvimento)

---

## 📋 Regras de Negócio Implementadas

O sistema consome a API pública da **Open-Meteo** para obter a temperatura atual e aplica as seguintes regras para a sugestão de músicas:

- **Acima de 30ºC:** Sugere músicas de festa (**Party**)
- **Entre 15ºC e 30ºC:** Sugere músicas **Pop**
- **Entre 10ºC e 14ºC:** Sugere músicas de **Rock**
- **Abaixo de 10ºC:** Sugere músicas **Clássicas**

---

## ⚙️ Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação localmente em sua máquina.

### Pré-requisitos
- Node.js instalado (v18 ou superior recomendada)
- Gerenciador de pacotes NPM

### Passo a Passo

1. Clone este repositório para sua máquina:
   ```bash
   git clone https://github.com
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd NOME_DO_REPOSITORIO
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```

O servidor estará rodando em `http://localhost:3000`.

---

## 🛣️ Rotas da API

### `GET /suggest`

Retorna a temperatura atual e a lista de músicas sugeridas.

**Parâmetros de Query:**
- `city` (Obrigatório): Nome da cidade a ser consultada.

**Exemplo de Requisição:**
`http://localhost:3000/suggest?city=SaoPaulo`

**Exemplo de Resposta (JSON):**
```json
{
  "city": "SaoPaulo",
  "temperature": "22.5ºC",
  "suggestedGenre": "Pop",
  "playlist": [
    "Blinding Lights - The Weeknd",
    "Houdini - Dua Lipa",
    "Flowers - Miley Cyrus"
  ]
}
```

---

## 🧠 Decisões de Arquitetura e Engenharia

- **Divisão em Camadas:** O projeto foi dividido entre *Controller* (responsável por receber as requisições e devolver as respostas) e *Service* (responsável por buscar as informações na API externa de clima). Isso facilita a manutenção e futuros testes unitários.
- **Mock de Dados:** Para manter o foco nas regras de negócio e evitar a complexidade de tokens de autenticação Oauth2 do Spotify em um teste júnior, as listas de músicas foram mockadas localmente.
- **Tratamento de Exceções:** Implementei blocos `try/catch` para garantir que falhas na API externa ou parâmetros inválidos retornem mensagens amigáveis em JSON ao usuário final, em vez de derrubar a aplicação.
