# Teste de carga com k6

[![Teste de carga](https://github.com/Lorenbou/performance-tests-k6-LorenzoGotuzzo/actions/workflows/carga.yml/badge.svg)](https://github.com/Lorenbou/performance-tests-k6-LorenzoGotuzzo/actions/workflows/carga.yml)

O teste simula clientes consultando o catálogo da ServeRest. Cada usuário virtual faz uma requisição `GET /produtos` e espera um segundo antes da próxima consulta.

| Tempo | Usuários virtuais |
| --- | --- |
| 0:00 a 1:30 | Sobe de 7 para 92 |
| 1:30 a 2:30 | Mantém 92 |
| 2:30 a 3:30 | Desce de 92 para 0 |

O k6 reprova o teste se o percentil 90 do tempo de resposta atingir 6.800 ms ou se a taxa de falhas atingir 25%. A consulta deve retornar HTTP 200. Erros de conexão também contam como falhas.

## Executar no laboratório

Com Node.js e k6 instalados, inicie a API em um terminal. [Instalação do k6](https://grafana.com/docs/k6/latest/set-up/install-k6/)

```sh
npx --yes serverest@3.5.0
```

Quando a API estiver disponível em `http://127.0.0.1:3000/produtos`, abra outro terminal na pasta do projeto e execute o teste.

```sh
k6 run test/produtos.js
```

## GitHub Actions

A cada push ou pull request, o workflow inicia uma instância da ServeRest no runner e executa a mesma rampa. Os tempos de resposta, a taxa de falhas e o total de requisições aparecem no log da etapa **Executar a rampa e avaliar os thresholds**. [Histórico de execuções](https://github.com/Lorenbou/performance-tests-k6-LorenzoGotuzzo/actions/workflows/carga.yml)
