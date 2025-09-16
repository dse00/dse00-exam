import { Atom, Banknote, ClipboardList, Cpu, Earth, Pyramid, Scale, TreePine } from 'lucide-react';

export const useSubject = () => {
  const subjects = [
    {
      name: '數學',
      key: 'maths',
      icon: <Pyramid />,
      theme: 'default',
      iconStroke: 'stroke-gray-600',
      buttonFill: 'bg-gray-500',
      textColor: 'text-gray-800',
    },
    {
      name: '化學',
      key: 'chem',
      icon: <Atom />,
      theme: 'default',
      iconStroke: 'stroke-rose-600',
      buttonFill: 'bg-rose-500',
      textColor: 'text-rose-800',
    },
    {
      name: '生物',
      key: 'bio',
      icon: <TreePine />,
      theme: 'default',
      iconStroke: 'stroke-emerald-600',
      buttonFill: 'bg-emerald-500',
      textColor: 'text-emerald-800',
    },
    {
      name: '物理',
      key: 'phys',
      icon: <Scale />,
      theme: 'default',
      iconStroke: 'stroke-sky-600',
      buttonFill: 'bg-sky-500',
      textColor: 'text-sky-800',
    },
    {
      name: '經濟',
      key: 'econ',
      icon: <Banknote />,
      theme: 'default',
      iconStroke: 'stroke-yellow-600',
      buttonFill: 'bg-yellow-500',
      textColor: 'text-yellow-800',
    },
    {
      name: 'BAFS',
      key: 'bafs',
      icon: <ClipboardList />,
      theme: 'default',
      iconStroke: 'stroke-stone-600',
      buttonFill: 'bg-stone-500',
      textColor: 'text-stone-800',
    },
    {
      name: 'ICT',
      key: 'ict',
      icon: <Cpu />,
      theme: 'default',
      iconStroke: 'stroke-slate-600',
      buttonFill: 'bg-slate-500',
      textColor: 'text-slate-800',
    },
    {
      name: '地理',
      key: 'geog',
      icon: <Earth />,
      theme: 'default',
      iconStroke: 'stroke-lime-600',
      buttonFill: 'bg-lime-500',
      textColor: 'text-lime-800',
    },
  ];

  return { subjects };
};
