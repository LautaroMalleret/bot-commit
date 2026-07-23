import Conf from 'conf';

// Creamos una instancia de Conf
const config = new Conf({ projectName: 'bot-commit' });

export const getApiKey = () => {
    return config.get('apiKey');
};

export const saveApiKey = (key) => {
    config.set('apiKey', key);
};

// ESTA ES LA FUNCIÓN QUE TE FALTA EXPORTAR:
export const deleteApiKey = () => {
    config.delete('apiKey');
};