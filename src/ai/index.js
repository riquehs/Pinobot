import { INSTRUCAO_IDENTIDADE } from '../config.js';
import { analisarMidia, consultarGemini, transcreverAudio } from './gemini.js';

export { transcreverAudio };
export { analisarMidia };

export async function consultarIA(pergunta, instrucaoSistema, historico = []) {
  const instrucaoCompleta = `${instrucaoSistema}\n\n${INSTRUCAO_IDENTIDADE}`;
  return consultarGemini(pergunta, instrucaoCompleta, historico);
}
