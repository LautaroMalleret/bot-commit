import Conf from 'conf';
const config = new Conf({ projectName: 'bot-commit' });

export const getApiKey = () => config.get('apiKey');
export const setApiKey = (key) => config.set('apiKey', key);