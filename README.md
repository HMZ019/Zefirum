# Clima em Manaus

**Veja ao vivo:** https://zefirum.vercel.app/

Painel com o clima de Manaus: condição atual, gráfico das próximas 24 horas e previsão de 7 dias. No topo, a cidade é desenhada e animada conforme o clima.

![Tela do painel com a cena noturna de Manaus](print.jpg)

## Funcionalidades

- Desenho animado de Manaus (Teatro Amazonas, Ponte Rio Negro e o Encontro das Águas) que muda conforme a hora e o tempo
- Temperatura, sensação térmica, umidade, vento e chance de chuva
- Gráfico de temperatura e chance de chuva nas próximas 24 horas
- Máxima, mínima e chance de chuva dos próximos 7 dias
- Telas de carregamento e de erro, com botão para tentar novamente
- Índice UV, qualidade do ar, direção do vento e horários do sol
- Nível do Rio Negro dos últimos 30 dias, lido do [Porto de Manaus](https://portodemanaus.com.br/nivel-do-rio-negro/) por uma função da Vercel
- Melhor hora para sair nas próximas 12 horas e comparação da máxima de hoje com os últimos 4 anos
- Avisos de tempo severo do [INMET](https://avisos.inmet.gov.br/) para a região de Manaus
- Pode ser instalado como app no celular ou no computador
- Layout responsivo, com botão de modo claro e escuro

## Tecnologias

- [React](https://react.dev/) com [Vite](https://vite.dev/)
- [Recharts](https://recharts.org/) para o gráfico
- [Lucide](https://lucide.dev/) para os ícones
- Fonte [Archivo](https://fontsource.org/fonts/archivo)
- Dados da [Open-Meteo](https://open-meteo.com/), que não precisa de chave

## Como rodar

É preciso ter o [Node.js](https://nodejs.org/) instalado (versão 22.12 ou mais nova).

```bash
npm install
npm run dev
npm test
```

Depois, abra http://localhost:5173.

## O que aprendi

- Criar um projeto React com Vite e separar a tela em componentes
- Buscar dados de uma API com `fetch`, deixando a chamada em um arquivo próprio
- Usar `useState` e `useEffect` para controlar carregamento e erro
- Transformar os dados da API para montar um gráfico
- Fazer um layout responsivo e com modo escuro usando CSS
