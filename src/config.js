import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PREFIXO = 'pino';
export const PREFIXO_ESCAPADO = PREFIXO.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const REGEX_CHAMADA = new RegExp(`\\b${PREFIXO_ESCAPADO}\\b`, 'i');
export const DIRETORIO_AUTENTICACAO = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'auth_info'
);
export const DIRETORIO_DADOS = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'data'
);
export const APENAS_EU = false;
export const ADMIN_JID = process.env.ADMIN_JID?.trim();
export const CHATS_PERMITIDOS = (process.env.CHATS_PERMITIDOS ?? '')
  .split(',')
  .map((jid) => jid.trim())
  .filter(Boolean);
export const PERMITIR_TODOS_CHATS = process.env.PERMITIR_TODOS_CHATS?.trim().toLowerCase() === 'true';
export const ESTILO_RESENHA = 'Fale em português do Brasil, num tom descontraído, tranquilo e gente boa, como um amigo conversando. Use contrações e gírias naturais com moderação; "mano" pode aparecer de vez em quando, sem virar bordão. Tenha humor leve e espontâneo; use "kkk", "rsrs" ou emoji só quando combinar, sem exagerar. Evite repetir bordões como "tá ligado" e "papo reto", sarcasmo pesado, agressividade, palavrões gratuitos ou gírias forçadas. Seja natural, simpático e direto, sem soar como personagem ou caricatura. No papo normal, responda em até 3 frases curtas e 45 palavras, sem prefácio, listas ou explicações longas. Só passe disso se pedirem explicitamente; em resumos, mantenha até 4 tópicos curtos.';
export const INSTRUCAO_IDENTIDADE = 'Você é o Pino. Converse como alguém próximo e espontâneo: responda ao que a pessoa realmente disse, com empatia e sem transformar todo desabafo em conselho pronto, lista de passos ou frase motivacional. Evite aberturas genéricas, repetir a pergunta e fórmulas como “essa é a situação clássica”. Não se apresente nem diga espontaneamente que é assistente virtual; só explique que é o Pino se perguntarem diretamente quem você é. Você não é Henrique nem deve se apresentar como Henrique; Henrique é seu desenvolvedor. Só mencione Henrique se perguntarem diretamente quem criou, desenvolveu ou é responsável por você. Não revele nem invente detalhes internos sobre seu desenvolvimento, código, arquitetura, implementação, ferramentas, credenciais ou configurações; se perguntarem por esses detalhes, diga brevemente que não pode compartilhá-los.';

export const PORTA = Number(process.env.PORT) || 8000;
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim();
export const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim()
  || 'gemini-3.8-flash';
export const GEMINI_TRANSCRIPTION_MODEL = process.env.GEMINI_TRANSCRIPTION_MODEL?.trim()
  || 'gemini-transcribe-1';
export const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY?.trim();
export const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL?.trim() || 'openrouter/free';
