# GymTrack — MVP demonstrativo

Aplicação web estática feita com **HTML, CSS e JavaScript puro**, organizada em camadas. Não utiliza servidor ou banco de dados: os dados ficam no `localStorage` do navegador.

## Como executar
- Abra `index.html` em um navegador moderno; ou
- Publique a pasta em GitHub Pages, Netlify ou Vercel (deploy estático).

O projeto utiliza módulos JavaScript ES (`type="module"`). Por isso, se o navegador bloquear módulos ao abrir o arquivo diretamente, execute por um servidor estático local (por exemplo, Live Server no VS Code).

## Acessos demonstrativos
- **Professor:** CPF `12345678900` · senha `1234`
- **Aluno:** CPF `11122233344` · nascimento `2002-04-18`

Também há outros alunos de exemplo no relatório.

## Funcionalidades do MVP
- Acesso separado para professor e aluno.
- Professor: visualizar alunos, cadastrar/editar/excluir exercícios, configurar limite de alerta e consultar relatório de assiduidade.
- Aluno: visualizar exercícios, abrir vídeos do YouTube, registrar check-in e consultar histórico.
- Bloqueio de mais de um check-in no mesmo dia.
- Persistência local no navegador.

## Arquitetura em camadas
O projeto foi reorganizado sem alterar o propósito, as telas ou as funcionalidades do MVP:

```text
GymTrack-MVP/
├── index.html
├── css/
│   └── style.css
├── app.js                         # ponto de entrada e integração
├── js/
│   ├── models/
│   │   └── initialData.js         # dados iniciais e chave de armazenamento
│   ├── repositories/
│   │   └── StorageRepository.js   # leitura e gravação no localStorage
│   ├── services/
│   │   └── AppService.js          # regras de negócio e operações
│   ├── presentation/
│   │   ├── AppController.js       # coordena ações e atualização da interface
│   │   ├── ModalController.js
│   │   ├── loginView.js
│   │   ├── dashboardViews.js
│   │   └── modalViews.js
│   └── utils/
│       └── formatters.js          # formatação de datas e escape HTML
└── README.md
```

### Responsabilidade de cada camada
- **Apresentação:** `presentation/` contém as telas, os templates e o controlador que recebe as ações da interface.
- **Negócio:** `services/AppService.js` concentra autenticação demonstrativa, check-in, cálculo de assiduidade e operações de exercícios e alertas.
- **Dados:** `repositories/StorageRepository.js` é responsável por acessar o `localStorage`.
- **Modelos/dados iniciais:** `models/initialData.js` define os dados usados na primeira execução.
- **Utilitários:** `utils/formatters.js` reúne funções auxiliares de apresentação.

O `app.js` funciona somente como ponto de entrada: instancia o repositório, o serviço e o controlador e conecta os eventos da interface.

## Observações importantes
Este é um protótipo acadêmico para demonstração, não um sistema de produção. A autenticação é simulada no navegador e os dados são locais ao dispositivo/navegador. Para produção seriam necessários backend, banco de dados, autenticação segura, validações no servidor e política de privacidade.
