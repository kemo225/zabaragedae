export interface Step {
  id: number;
  titleKey: string;
  descriptionKey: string;
}

export const stepsData: Step[] = [
  {
    id: 1,
    titleKey: "steps.step1.title",
    descriptionKey: "steps.step1.description",
  },
  {
    id: 2,
    titleKey: "steps.step2.title",
    descriptionKey: "steps.step2.description",
  },
  {
    id: 3,
    titleKey: "steps.step3.title",
    descriptionKey: "steps.step3.description",
  },
];
