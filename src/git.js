import { simpleGit } from 'simple-git';

const git = simpleGit();

export const getStagedDiff = async () => {
  const diff = await git.diff(['--cached']);
  return diff;
};

export const makeCommit = async (message) => {
  await git.commit(message);
};