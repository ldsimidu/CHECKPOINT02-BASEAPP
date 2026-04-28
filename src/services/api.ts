export interface MotivationQuote {
  text: string;
  author: string;
}

export interface CategoryOption {
  name: string;
  icon: string;
}

const fallbackCategories: CategoryOption[] = [
  { name: 'Trabalho', icon: '💼' },
  { name: 'Estudos', icon: '📚' },
  { name: 'Saúde', icon: '🏃' },
  { name: 'Casa', icon: '🏠' },
  { name: 'Pessoal', icon: '✨' },
];

const emojiMap: Record<string, string> = {
  beauty: '💄',
  fragrances: '🌸',
  furniture: '🛋️',
  groceries: '🛒',
  'home-decoration': '🏠',
  kitchen: '🍳',
  laptops: '💻',
  mens: '👔',
  motorcycle: '🏍️',
  skincare: '🧴',
  smartphones: '📱',
  sports: '⚽',
  sunglasses: '🕶️',
  tops: '👕',
  vehicle: '🚗',
  watches: '⌚',
  womens: '👗',
};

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
  try {
    const response = await fetch('https://dummyjson.com/products/categories');
    if (!response.ok) {
      return fallbackCategories;
    }

    const data = (await response.json()) as Array<string | { slug: string; name: string }>;
    const normalized = data.slice(0, 8).map((item) => {
      const rawName = typeof item === 'string' ? item : item.name;
      const slug = typeof item === 'string' ? item : item.slug;
      const icon = Object.entries(emojiMap).find(([key]) =>
        slug.toLowerCase().includes(key),
      )?.[1];

      return {
        name: rawName,
        icon: icon ?? '🗂️',
      };
    });

    return normalized.length > 0 ? normalized : fallbackCategories;
  } catch {
    return fallbackCategories;
  }
}
