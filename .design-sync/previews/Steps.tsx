import { Steps } from '@anser/ui';

const SIGN_UP = ['Your details', 'Your plan', 'Payment', 'Ready'];

export const FirstStep = () => <Steps label="Sign-up steps" steps={SIGN_UP} current={1} />;
export const Payment = () => <Steps label="Sign-up steps" steps={SIGN_UP} current={3} />;
