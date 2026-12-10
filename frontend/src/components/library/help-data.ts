export const libraryPolicies = {
  loans: { booksAtOnce: 1, durationDays: 15, renewalDays: 15, suspensionDaysPerLateDay: 1 },
  access: { registrationRequiredForLoans: true, activeLinkRequiredForLoans: true, registrationRequiredForVisits: false },
  use: { childrenMustReadBeforeComputerUse: true, foodAllowed: false, drinksAllowed: false },
  hours: { weekdays: [2, 3, 4, 5], weekdaySessions: [[8, 13], [13, 18]], saturday: [9, 17] },
} as const;

export interface LibraryUnit {
  id: string;
  name: string;
  imageSrc: string | null;
  imageAlt: string;
  address: string;
  description: string;
}

export const libraryUnits: LibraryUnit[] = [
  {
    id: 'jose-walter',
    name: 'Cuca José Walter',
    imageSrc: '/imagens/cuca-jose-walter.png',
    imageAlt: 'Fachada do Cuca José Walter',
    address: 'Rua 69, s/n, no bairro Prefeito José Walter, em Fortaleza - CE (CEP: 60810-670).',
    description: 'O equipamento está situado próximo à Avenida Presidente Costa e Silva (Perimetral) e à pracinha central do conjunto. Conta com biblioteca comunitária e espaços voltados à cultura, leitura e juventude.',
  },
  {
    id: 'mondubim',
    name: 'Cuca Mondubim',
    imageSrc: '/imagens/cuca-mondubim.png',
    imageAlt: 'Fachada do Cuca Mondubim',
    address: 'Rua Santa Marlúcia, s/n, no bairro Mondubim, em Fortaleza - CE (CEP: 60764-190).',
    description: 'O equipamento está situado próximo à Lagoa do Mondubim. Conta com biblioteca comunitária, espaços de leitura e atividades formativas para a juventude.',
  },
  {
    id: 'jangurussu',
    name: 'Cuca Jangurussu',
    imageSrc: '/imagens/cuca-jangurussu.png',
    imageAlt: 'Fachada do Cuca Jangurussu',
    address: 'Av. Governador Leonel Brizola, s/n, no bairro Jangurussu, em Fortaleza - CE (CEP: 60866-680).',
    description: 'O equipamento está situado próximo ao Conjunto São Cristóvão. Oferece biblioteca, acervo para leitura, oficinas culturais e práticas esportivas.',
  },
  {
    id: 'pici',
    name: 'Cuca Pici',
    imageSrc: '/imagens/cuca-pici.png',
    imageAlt: 'Fachada do Cuca Pici',
    address: 'Rua Coronel Matos Dourado, 1499, no bairro Pici, em Fortaleza - CE (CEP: 60511-370).',
    description: 'O equipamento está situado próximo ao Campus do Pici (UFC). Dispõe de biblioteca, áreas de estudo, cultura e formação juvenil.',
  },
  {
    id: 'barra',
    name: 'Cuca Barra',
    imageSrc: '/imagens/cuca-barra.png',
    imageAlt: 'Fachada do Cuca Barra',
    address: 'Av. Presidente Castelo Branco, 6417, no bairro Barra do Ceará, em Fortaleza - CE (CEP: 60334-100).',
    description: 'O equipamento está situado próximo à Vila do Mar e à foz do Rio Ceará. Conta com biblioteca, salas de estudo e programação cultural e esportiva.',
  },
];

export const faqCategories = [
  {
    "id": "category-1",
    "title": "Cadastro e acesso",
    "questions": [
      {
        "question": "Quem pode utilizar a biblioteca do CUCA?",
        "answer": "Todos podem frequentar a biblioteca. Entretanto, para realizar empréstimos de livros, é necessário possuir vínculo ativo com o CUCA no mês vigente."
      },
      {
        "question": "Preciso ter cadastro para pegar livros emprestados?",
        "answer": "Sim! Para realizar empréstimos, é necessário possuir cadastro no sistema de identificação da Juventude (Juv) e vínculo ativo com o CUCA no mês vigente."
      },
      {
        "question": "Como faço meu cadastro?",
        "answer": "O cadastro pode ser realizado por meio dos canais oficiais de atendimento da Juventude de Fortaleza. Acesse o Portal da Juventude para consultar as opções disponíveis."
      },
      {
        "question": "Posso frequentar a biblioteca sem cadastro?",
        "answer": "Sim! É possível utilizar o espaço para leitura, pesquisa e estudo sem realizar empréstimos de livros."
      }
    ]
  },
  {
    "id": "category-2",
    "title": "Empréstimos e devoluções",
    "questions": [
      {
        "question": "Quantos livros posso pegar emprestados?",
        "answer": "É permitido pegar um livro por vez."
      },
      {
        "question": "Por quanto tempo posso ficar com o livro?",
        "answer": `O prazo de empréstimo é de ${libraryPolicies.loans.durationDays} dias.`
      },
      {
        "question": "Posso renovar o empréstimo?",
        "answer": `Sim! É possível renovar o empréstimo por mais ${libraryPolicies.loans.renewalDays} dias.`
      },
      {
        "question": "O que acontece se eu atrasar a devolução?",
        "answer": "O usuário ficará impedido de realizar novos empréstimos pelo mesmo período de dias correspondente ao atraso."
      },
      {
        "question": "Posso pegar livros emprestados em qualquer CUCA?",
        "answer": "A disponibilidade dos livros depende do acervo de cada unidade. Consulte a equipe da biblioteca para verificar as possibilidades de empréstimo em outra sede."
      }
    ]
  },
  {
    "id": "category-3",
    "title": "Acervo e consulta",
    "questions": [
      {
        "question": "Como posso saber quais livros estão disponíveis?",
        "answer": "A disponibilidade dos livros pode ser consultada diretamente no sistema da biblioteca."
      },
      {
        "question": "Posso consultar livros dentro da biblioteca sem fazer empréstimo?",
        "answer": "Sim! A consulta local é permitida, e qualquer pessoa pode utilizar o espaço para leitura e pesquisa."
      },
      {
        "question": "A biblioteca possui livros de quais gêneros?",
        "answer": "O acervo contempla diferentes gêneros e temas, como literatura brasileira e estrangeira, poesia, quadrinhos, desenvolvimento pessoal, educação e outros."
      }
    ]
  },
  {
    "id": "category-4",
    "title": "As cinco unidades CUCA",
    "questions": [
      {
        "question": "Onde ficam as bibliotecas dos CUCA?",
        "answer": "As bibliotecas estão presentes nos cinco equipamentos CUCA de Fortaleza:\n- CUCA Barra;\n- CUCA Jangurussu;\n- CUCA Mondubim;\n- CUCA José Walter;\n- CUCA Pici."
      },
      {
        "question": "Posso consultar o acervo de outra unidade?",
        "answer": "Sim, é possível verificar a disponibilidade de livros em outras unidades. Consulte o sistema ou a equipe da biblioteca para saber se a obra desejada está disponível."
      },
      {
        "question": "Os horários de funcionamento são iguais em todos os CUCA?",
        "answer": "Os horários de atendimento das bibliotecas são:\n- Terça a sexta-feira: das 8h às 13h e das 13h às 18h.\n- Sábado: das 9h às 17h.\nRecomenda-se confirmar o funcionamento com a unidade desejada."
      }
    ]
  },
  {
    "id": "category-5",
    "title": "Outras dúvidas",
    "questions": [
      {
        "question": "Posso estudar na biblioteca?",
        "answer": "Sim! A biblioteca possui mesas e computadores disponíveis para quem deseja estudar, ler, pesquisar ou realizar atividades."
      },
      {
        "question": "Posso utilizar notebook ou computador da biblioteca?",
        "answer": "Sim! Os usuários podem utilizar os computadores disponíveis. Para as crianças, é necessário realizar a leitura de um livro como requisito para utilizar os computadores."
      },
      {
        "question": "Posso levar alimentos e bebidas para a biblioteca?",
        "answer": "Não. Para preservar os livros, equipamentos e o ambiente de estudo, não é permitido consumir alimentos ou bebidas dentro da biblioteca."
      },
      {
        "question": "Posso sugerir livros para aquisição ou doar livros?",
        "answer": "Sim! Você pode sugerir títulos para futuras aquisições e também contribuir com o acervo por meio de doações. Antes de sugerir ou doar um livro, é possível verificar se a obra já está disponível em outra unidade CUCA."
      },
      {
        "question": "Como faço para entrar em contato com a biblioteca?",
        "answer": "Cada biblioteca dos CUCA possui um endereço de e-mail próprio para atendimento. Escolha a unidade desejada e entre em contato pelo e-mail correspondente."
      }
    ]
  }
];
