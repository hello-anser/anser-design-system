import { Tab, Tabs } from '@anser/ui';

export const Knowledge = () => (
  <Tabs label="Knowledge">
    <Tab href="#questions" current count={4}>
      Questions to answer
    </Tab>
    <Tab href="#answers" count={12}>
      Your answers
    </Tab>
    <Tab href="#details">Business details</Tab>
    <Tab href="#sources">Where it came from</Tab>
  </Tabs>
);
