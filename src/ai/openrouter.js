import { OPENROUTER_API_KEY, OPENROUTER_MODEL } from '../config.js';

export async function consultarOpenRouter(pergunta, instrucaoSistema, historico = []) {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY não está configurada.');
  }

  let resposta;
  try {
    resposta = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'X-Title': 'PinoBot'
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          { role: 'system', content: instrucaoSistema },
          ...historico.map(({ role, content }) => ({ role, content })),
          { role: 'user', content: pergunta }
        ]
      })
    });
  } catch (causa) {
    throw new Error('Falha de conexão com o OpenRouter.', { cause: causa });
  }

  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const mensagem = dados?.error?.message || `HTTP ${resposta.status}`;
    const erro = new Error(`OpenRouter falhou (${resposta.status}): ${mensagem}`);
    erro.status = resposta.status;
    throw erro;
  }

  const conteudo = dados?.choices?.[0]?.message?.content;
  const texto = typeof conteudo === 'string'
    ? conteudo.trim()
    : Array.isArray(conteudo)
      ? conteudo.map((parte) => parte?.text ?? '').join('').trim()
      : '';

  // Alguns modelos vazam marcadores de controle como texto comum na resposta.
  // Eles não são parte da mensagem que deve chegar ao WhatsApp.
  const textoLimpo = texto
    .replace(/<\/?tool_call>/gi, '')
    .replace(/<\|(?:tool_call|\/tool_call)\|>/gi, '')
    .trim();

  return textoLimpo || 'Não consegui gerar uma resposta desta vez.';
}
