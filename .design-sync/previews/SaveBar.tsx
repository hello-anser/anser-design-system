import { SaveBar } from '@anser/ui';

export const OneChange = () => <SaveBar changes={1} />;

export const SeveralToPublish = () => <SaveBar changes={2} saveLabel="Publish" />;

export const Saving = () => <SaveBar changes={3} saving />;

export const NotSaved = () => (
  <SaveBar changes={1} message="Something went wrong on our side and nothing was saved. Try again in a minute." />
);
