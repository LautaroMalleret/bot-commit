import { simpleGit } from 'simple-git';

const git = simpleGit();

export const getStagedDiff = async () => {
    // Verificamos si estamos en un repositorio de git
    const isRepo = await git.checkIsRepo();
    if (!isRepo) throw new Error('NOT_A_GIT_REPO');

    // Obtenemos el diff de los archivos que están en el "stage" (git add)
    const diff = await git.diff(['--cached']);
    return diff;
};

export const commitChanges = async (message) => {
    return await git.commit(message);
};