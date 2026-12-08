import { Checkbox } from '@anser/ui';

export const Terms = () => (
  <Checkbox name="terms" defaultChecked>
    I agree to the <a href="https://helloanser.com/terms">terms</a> and have read the{' '}
    <a href="https://helloanser.com/privacy">privacy policy</a>.
  </Checkbox>
);
export const Unticked = () => <Checkbox name="terms">I agree to the terms and have read the privacy policy.</Checkbox>;
