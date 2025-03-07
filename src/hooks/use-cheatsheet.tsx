import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS, StatusEnum } from '@/constants';
import services from '@/services';
import { CreateCheatSheetType } from '@/types/cheatsheet.type';

import { useMyToast } from './useMyToast';
import { useUser } from './useUser';

export default () => {
  const { token, userData } = useUser();
  const queryClient = useQueryClient();
  const { successToast } = useMyToast();

  const invalidateCheatsheetQuery = () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CHEATSHEET] });

  const {
    data: cheatSheetData,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: [QUERY_KEYS.CHEATSHEET],
    queryFn: () => services.getCheatsheets(token as string),
    enabled: !!token,
  });

  const { mutate: createCheatssheet } = useMutation({
    mutationFn: (createCheatssheetDto: CreateCheatSheetType) => {
      return services.createCheatsheet(token as string, createCheatssheetDto);
    },
    onSuccess: () => {
      invalidateCheatsheetQuery();
      successToast('AI 製作中。。。');
    },
  });

  const { mutate: deleteCheatSheet } = useMutation({
    mutationFn: (id: string) => {
      return services.deleteCheatSheet(token as string, id);
    },
    onSuccess: () => {
      invalidateCheatsheetQuery();
      successToast('刪除成功');
    },
  });

  const isMaking = cheatSheetData?.some(a => a.status === StatusEnum.PENDING);

  return {
    isMaking,
    cheatSheetData,
    createCheatssheet,
    invalidateCheatsheetQuery,
    deleteCheatSheet,
    isLoading,
    isFetching,
  };
};

export const DEMO_CHEATSHEET = [
  {
    questionNo: '2022Q17',
    title: 'Distillation vs. Cracking & Fractional Distillation',
    summary: [
      'The given setup can be used for distillation.',
      'Obtaining pure water from seawater is possible through distillation. (True)',
      'Obtaining propane from diesel oil requires cracking, which is not supported. (False)',
      'Obtaining oxygen from liquefied air requires fractional distillation, which is not supported. (False)',
      'Correct Answer: A (1) only',
    ],
    key_concepts: [
      'Distillation is used to separate substances based on boiling points.',
      'Cracking breaks down large hydrocarbons into smaller ones and requires specific conditions.',
      'Fractional distillation is needed to separate gases like oxygen from liquefied air.',
    ],
    takeaway: [
      'Distillation works for purifying water but not for complex separations like cracking or fractional distillation.',
    ],
  },
  {
    questionNo: '2022Q20',
    title: 'Sodium and Water Reaction',
    summary: [
      'Sodium moves quickly on water due to hydrogen gas production. (True)',
      'The solution turns blue/purple (not red) due to NaOH formation. (False)',
      'The reaction is exothermic, releasing heat. (True)',
      'Correct Answer: C (1) and (3) only',
    ],
    key_concepts: [
      'Sodium reacts vigorously with water, producing NaOH and H₂ gas.',
      'NaOH is a strong base, turning universal indicator blue/purple.',
      'The reaction is highly exothermic and can cause flames.',
    ],
    takeaway: ['Alkali metals react violently with water, forming a basic solution.'],
  },
  {
    questionNo: '2022Q21',
    title: 'Standard Enthalpy Changes of Carbon Compounds',
    summary: [
      'The enthalpy change of formation of graphite is zero. (True)',
      'The enthalpy change of combustion of CO is negative (exothermic). (True)',
      'The enthalpy change of formation of CO is NOT equal to the combustion of graphite. (False)',
      'Correct Answer: A (1) and (2) only',
    ],
    key_concepts: [
      'Elements in their standard state (e.g., graphite) have zero enthalpy of formation.',
      'Combustion reactions release heat, making their enthalpy changes negative.',
      'Formation and combustion processes differ in reaction pathways.',
    ],
    takeaway: ['Graphite’s formation enthalpy is zero, and combustion of CO is exothermic.'],
  },
  {
    questionNo: '2022Q23',
    title: 'Properties of Petroleum Fractions',
    summary: [
      'Heavier fractions are darker in color. (True)',
      'Higher boiling fractions have greater viscosity. (True)',
      'Lighter fractions are more flammable. (True)',
      'Correct Answer: D (1, 2, and 3)',
    ],
    key_concepts: [
      'Heavier petroleum fractions are darker and more viscous.',
      'Lighter fractions (e.g., gasoline) ignite more easily than heavier ones (e.g., diesel).',
    ],
    takeaway: ['Petroleum fractions vary in color, viscosity, and flammability.'],
  },
  {
    questionNo: '2022Q24',
    title: 'Empirical Formula vs. Enthalpy Change of Combustion',
    summary: [
      'Ethene and but-1-ene have the same enthalpy change of combustion. (False)',
      'Ethene and but-1-ene have the same empirical formula. (True)',
      'Correct Answer: C (1st statement false, 2nd statement true)',
    ],
    key_concepts: [
      'Compounds with different molecular formulas can have similar combustion trends.',
      'Empirical formulas show the simplest ratio of atoms but do not dictate combustion properties.',
    ],
    takeaway: ['Empirical formula similarity does not mean identical combustion properties.'],
  },
  {
    questionNo: '2022Q25',
    title: 'Gas Volume Ratio in Combustion Reactions',
    summary: [
      'Methane and ethane react with oxygen in known volume ratios.',
      'From CO₂ produced, methane volume is determined as 20 cm³.',
      'Correct Answer: B (20 cm³)',
    ],
    key_concepts: [
      'Methane (CH₄) produces CO₂ in a 1:1 ratio.',
      'Ethane (C₂H₆) produces CO₂ in a 1:2 ratio.',
      'Using total CO₂ volume, methane proportion is calculated.',
    ],
    takeaway: ['Gas stoichiometry allows determination of individual gas volumes.'],
  },
  {
    questionNo: '2022Q36',
    title: 'Misconceptions About Chemical Equilibrium',
    summary: [
      'At equilibrium, reactant and product concentrations are equal. (False)',
      'At equilibrium, forward and backward reaction rates are zero. (False)',
      'Correct Answer: D (Both false)',
    ],
    key_concepts: [
      'At equilibrium, reaction rates are equal, but reactions continue.',
      'Concentrations remain constant but are not necessarily equal.',
      'Equilibrium constant (K) defines the concentration ratio.',
    ],
    takeaway: ["Equilibrium ≠ equal concentrations; it's a balance of reaction rates."],
  },
];
