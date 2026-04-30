export interface MotivationQuote {
  text: string;
  author: string;
}

export interface CategoryOption {
  name: string;
  icon: string;
}

const fallbackCategories: CategoryOption[] = [
  { name: 'Algoritmos', icon: 'code-2' },
  { name: 'Estruturas de Dados', icon: 'folder-kanban' },
  { name: 'Banco de Dados', icon: 'database' },
  { name: 'Mobile', icon: 'smartphone' },
  { name: 'Arquitetura de Software', icon: 'circuit-board' },
  { name: 'Projeto', icon: 'laptop-minimal-check' },
  { name: 'Documentação', icon: 'file-code-2' },
  { name: 'Estágio', icon: 'briefcase-business' },
  { name: 'Revisão para Prova', icon: 'graduation-cap' },
];

export async function fetchMotivationalQuote(): Promise<MotivationQuote> {
  const response = await fetch('https://dummyjson.com/quotes/random');
  if (!response.ok) {
    throw new Error('Não foi possível carregar a frase motivacional.');
  }

  const data = (await response.json()) as { quote?: string; author?: string };
  return {
    text: data.quote ?? 'Continue em frente, um passo por vez.',
    author: data.author ?? 'TaskFlow',
  };
}

export async function fetchTaskCategories(): Promise<CategoryOption[]> {
  return fallbackCategories;
}
