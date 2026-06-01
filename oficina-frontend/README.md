# 🚀 Oficina Cyberpunk 2077 - Sistema de Gerenciamento Automotivo

## 💻 Sobre o Projeto
Um sistema Fullstack desenvolvido para gerenciar o fluxo de entrada, orçamentos e serviços de veículos em uma oficina mecânica. O projeto combina um backend robusto com uma interface de usuário altamente reativa, estilizada com uma temática "Cyberpunk" baseada em componentes Neon. 

Este projeto foi construído como requisito prático e de avaliação para o curso de Tecnologia em Análise e Desenvolvimento de Sistemas (TADS) da Faculdade Reges.

## 🛠️ Tecnologias e Arquitetura

O sistema foi dividido em duas camadas principais, garantindo a separação de responsabilidades e facilitando a manutenção:

**Frontend (A Fachada):**
*   **Angular (v17/18):** Utilização de *Standalone Components* para estruturação modular.
*   **TypeScript & HTML/CSS:** Lógica de negócios no cliente e estruturação.
*   **Bootstrap:** Estilização responsiva com customização CSS para o tema Cyberpunk (efeitos neon, sombras e dark mode nativo).
*   **Gerenciamento de Estado:** Uso de `ChangeDetectorRef` e `NgZone` para garantir o ciclo de vida e a renderização instantânea dos dados na tela (sem necessidade de recarregar a página).

**Backend (O Gerente) & Banco de Dados (O Cofre):**
*   **C# .NET:** Construção de uma API RESTful para intermediar as requisições do frontend.
*   **MySQL:** Banco de dados relacional para persistência segura das informações dos clientes e veículos.
*   **Entity Framework (EF Core):** Mapeamento Objeto-Relacional (ORM) para comunicação eficiente entre o código C# e o banco MySQL, incluindo geração automática de tabelas.
*   **DBeaver:** Ferramenta de administração de banco de dados utilizada para monitoramento das tabelas e registros.

## ✨ Funcionalidades Principais
*   **CRUD Completo:** Criação, Leitura, Atualização e Exclusão de registros de veículos e clientes.
*   **Validação de Dados:** Prevenção contra envio de formulários em branco.
*   **Feedback Visual:** Alertas dinâmicos confirmando ações de sucesso ou erros.
*   **Atualização em Tempo Real:** Comunicação fluida com a API, refletindo os dados do banco imediatamente na interface.

## ⚙️ Como Executar o Projeto Localmente

**Pré-requisitos:** Node.js, Angular CLI, SDK do .NET e servidor MySQL rodando.

1. **Clone o repositório:**
```bash
   git clone [https://github.com/SeuUsuario/oficina-cyberpunk.git](https://github.com/SeuUsuario/oficina-cyberpunk.git)