import type { Topic } from '@/types/topic.types';

export const topicsDb: Topic[] = [
  {
    id: 1,
    title: 'JavaScript',
    description: 'Основи JavaScript та підготовка до співбесіди.',
    noteCount: 8,
    updatedAt: '2 hours ago',
  },
  {
    id: 3,
    title: 'TypeScript',
    description:
      'Типи, інтерфейси та generics. Практичне використання типізації для безпечної розробки застосунків.',
    noteCount: 5,
    updatedAt: '3 days ago',
  },
  {
    id: 4,
    title: 'HTML',
    description:
      'Семантика, форми та структура сторінки. Заголовки, списки, посилання, таблиці й доступність.',
    noteCount: 3,
    updatedAt: '1 week ago',
  },
  {
    id: 5,
    title: 'CSS',
    description:
      'Flexbox, Grid, позиціонування та адаптивність. Вивчення сучасних підходів до компонування сторінок.',
    noteCount: 15,
    updatedAt: '5 hours ago',
  },
  {
    id: 6,
    title: 'Tailwind CSS',
    description:
      'Утилітарні класи та побудова UI. Відступи, кольори, типографіка, адаптивні стилі та стани інтерактивних елементів.',
    noteCount: 7,
    updatedAt: 'Today',
  },
  {
    id: 7,
    title: 'HTTP',
    description: 'GET, POST, статус-коди та API.',
    noteCount: 2,
    updatedAt: '4 days ago',
  },
  {
    id: 8,
    title: 'Git',
    description:
      'Коміти, гілки та робота з GitHub. Злиття змін, вирішення конфліктів і командна розробка.',
    noteCount: 9,
    updatedAt: 'Yesterday',
  },
  {
    id: 11,
    title: 'JavaScript: просунуті концепції та підготовка до технічної співбесіди',
    description:
      'Замикання, область видимості, прототипи, асинхронність, Promise, async/await та event loop. Практичні завдання для глибшого розуміння мови.',
    noteCount: 21,
    updatedAt: '30 minutes ago',
  },
  {
    id: 21,
    title: 'React: компоненти, керування станом та архітектура великих застосунків',
    description:
      'Розбираємо життєвий цикл компонентів, хуки, контекст, повторне використання логіки, оптимізацію рендерингу та організацію структури проєкту.',
    noteCount: 18,
    updatedAt: '2 days ago',
  },
  {
    id: 31,
    title: 'TypeScript',
    description:
      'Типи, інтерфейси та generics. Типізація функцій, об’єктів і масивів. Utility types, narrowing, union та intersection types. Практика написання надійного коду з TypeScript у React-проєктах.',
    noteCount: 24,
    updatedAt: '1 hour ago',
  },
  {
    id: 41,
    title: 'HTML: семантична структура та доступність вебсторінок',
    description:
      'Семантичні теги, форми, таблиці, метадані та доступність. Як правильно структурувати контент, щоб сторінки були зрозумілими для браузерів, пошукових систем і допоміжних технологій.',
    noteCount: 6,
    updatedAt: '6 days ago',
  },
  {
    id: 51,
    title: 'CSS',
    description: 'Flexbox і Grid.',
    noteCount: 1,
    updatedAt: 'Today',
  },
  {
    id: 61,
    title: 'Tailwind CSS: практичний посібник зі створення адаптивних інтерфейсів',
    description:
      'Утилітарний підхід до стилізації компонентів, налаштування дизайн-токенів, адаптивні брейкпойнти, hover та focus стани, робота з темами й повторне використання стилів.',
    noteCount: 32,
    updatedAt: 'Yesterday',
  },
  {
    id: 71,
    title: 'HTTP та REST API',
    description:
      'Методи HTTP, коди відповідей, заголовки, параметри запитів, автентифікація та обробка помилок під час взаємодії клієнта із сервером.',
    noteCount: 11,
    updatedAt: '3 hours ago',
  },
  {
    id: 81,
    title: 'Git',
    description: 'Коміти та гілки.',
    noteCount: 4,
    updatedAt: '2 weeks ago',
  },
];
