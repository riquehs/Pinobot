import { INSTRUCAO_IDENTIDADE } from '../config.js';
import { analisarMidia, transcreverAudio } from './gemini.js';
import { consultarOpenRouter } from './openrouter.js';

export { transcreverAudio };
export { analisarMidia };

export async function consultarIA(pergunta, instrucaoSistema, historico = []) {
  const instrucaoCompleta = `${instrucaoSistema}\n\n${INSTRUCAO_IDENTIDADE}`;
  return consultarOpenRouter(pergunta, instrucaoCompleta, historico);
}
