# 🏅 Calculadora de Média de Atletas

Este projeto é um exercício do curso **DevStart** do **SENAI Santa Catarina**.  
Ele consiste em criar uma aplicação em **JavaScript** que calcula a média das notas de atletas em uma competição de ginástica artística, desconsiderando a maior e a menor nota.

---

## 🚀 Funcionalidades

- Recebe o nome e as notas de cada atleta;
- Calcula a média das notas sem considerar a maior e a menor nota;
- Exibe no console:
  - Nome do atleta
  - Notas originais
  - Média válida

---

## 🛠 Tecnologias

- JavaScript (ES6)
- Node.js (para executar localmente)
- Qualquer navegador moderno (opcional)

---

## 📁 Estrutura do Projeto

```

pontuacao_atletas/
│
├─ script.js        # Lógica principal do cálculo de médias
└─ README.md        # Este arquivo

````

Exemplo de um atleta no código:

```javascript
{
  nome: "Cesar Abascal",
  notas: [10, 9.34, 8.42, 10, 7.88]
}
````

---

## 💻 Como Executar

1. Abra o terminal (Prompt de Comando ou PowerShell) e navegue até a pasta do projeto:

```bash
cd C:\Estudos\projetos_dev_start\pontuacao_atletas
```

2. Execute o script com Node.js:

```bash
node script.js
```

3. O console exibirá o resultado, mostrando nome, notas e média válida de cada atleta.

---

## 📊 Exemplo de Saída

```
Atleta: Cesar Abascal
Notas Obtidas: 10, 9.34, 8.42, 10, 7.88
Média Válida: 9.25
-----------
Atleta: Fernando Puntel
Notas Obtidas: 8, 10, 10, 7, 9.33
Média Válida: 9.11
-----------
Atleta: Daiane Jelinsky
Notas Obtidas: 7, 10, 9.5, 9.5, 8
Média Válida: 9
-----------
Atleta: Bruno Castro
Notas Obtidas: 10, 10, 10, 9, 9.5
Média Válida: 9.83
-----------
```

---

## 👤 Autor

**Elisvaldo Braga**
Exercício do curso **DevStart** - SENAI Santa Catarina

---

## ⚡ Observações

* O código mantém o array original das notas intacto.
* A média é calculada considerando apenas as três notas do meio, ignorando a maior e a menor.
* Fácil de adaptar para receber entradas de usuários via `prompt()` ou formulários HTML.


