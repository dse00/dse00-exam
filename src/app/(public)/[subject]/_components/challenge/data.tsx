const tasks = [
  { key: 1, title: '第一關', level: 3, bg: 'bg-teal-300/40', color: 'bg-teal-600' },
  { key: 2, title: '第二關', level: 3, bg: 'bg-teal-300/50', color: 'bg-teal-600' },
  { key: 3, title: '第三關', level: 3, bg: 'bg-teal-300/60', color: 'bg-teal-600' },
  { key: 4, title: '第四關', level: 3, bg: 'bg-teal-300/80', color: 'bg-teal-600' },
  { key: 5, title: '第五關', level: 3, bg: 'bg-teal-300/100', color: 'bg-teal-600' },

  { key: 6, title: '第六關', level: 4, bg: 'bg-lime-300/40', color: 'bg-lime-600' },
  { key: 7, title: '第七關', level: 4, bg: 'bg-lime-300/50', color: 'bg-lime-600' },
  { key: 8, title: '第八關', level: 4, bg: 'bg-lime-300/60', color: 'bg-lime-600' },
  { key: 9, title: '第九關', level: 4, bg: 'bg-lime-300/80', color: 'bg-lime-600' },
  { key: 10, title: '第十關', level: 4, bg: 'bg-lime-300/100', color: 'bg-lime-600' },

  { key: 11, title: '第十一關', level: 5, bg: 'bg-amber-300/40', color: 'bg-amber-600' },
  { key: 12, title: '第十二關', level: 5, bg: 'bg-amber-300/50', color: 'bg-amber-600' },
  { key: 13, title: '第十三關', level: 5, bg: 'bg-amber-300/60', color: 'bg-amber-600' },
  { key: 14, title: '第十四關', level: 5, bg: 'bg-amber-300/80', color: 'bg-amber-600' },
  { key: 15, title: '第十五關', level: 5, bg: 'bg-amber-300/100', color: 'bg-amber-600' },

  { key: 16, title: '第十六關', level: 6, bg: 'bg-orange-300/40', color: 'bg-orange-600' },
  { key: 17, title: '第十七關', level: 6, bg: 'bg-orange-300/50', color: 'bg-orange-600' },
  { key: 18, title: '第十八關', level: 6, bg: 'bg-orange-300/60', color: 'bg-orange-600' },
  { key: 19, title: '第十九關', level: 6, bg: 'bg-orange-300/80', color: 'bg-orange-600' },
  { key: 20, title: '第二十關', level: 6, bg: 'bg-orange-300/100', color: 'bg-orange-600' },

  { key: 21, title: '第二十一關', level: 7, bg: 'bg-fuchsia-800/60', color: 'bg-fuchsia-900' },
  { key: 22, title: '第二十二關', level: 7, bg: 'bg-fuchsia-800/70', color: 'bg-fuchsia-900' },
  { key: 23, title: '第二十三關', level: 7, bg: 'bg-fuchsia-800/80', color: 'bg-fuchsia-900' },
  { key: 24, title: '第二十四關', level: 7, bg: 'bg-fuchsia-800/90', color: 'bg-fuchsia-900' },
  { key: 25, title: '第二十五關', level: 7, bg: 'bg-fuchsia-800/100', color: 'bg-fuchsia-900' },
];

export type TaskType = (typeof tasks)[0];

export { tasks };
