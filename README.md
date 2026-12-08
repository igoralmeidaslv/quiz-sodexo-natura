# Quiz Sodexo Natura

Portal interno e **não oficial** da equipe Sodexo na unidade Natura: avaliações diárias de boas práticas, checklist, quizzes e ranking mensal por grupo.

- Equipe: abre o site e entra com o PIN de 4 números.
- Gestão: abre o site com `?gestao` no final do endereço e entra com o PIN de 6 números.

- TV vertical do refeitório: abre o site com `?tv` no final do endereço (cardápio automático por horário).
- Limpeza: escala e tarefas com checklist, avisos no celular e imagem da escala.

- Quiz semanal: abre sozinho toda segunda à meia-noite e encerra no domingo às 23h59. Lembretes no celular às 9h (e 18h no domingo) para quem ainda não respondeu. A gestão pode gerar quizzes com IA (Gemini) e revisar antes de salvar.
- Recados da gestão (privados): a gestão explica a cada pessoa por que perdeu pontos ou por que está indo bem; só a própria pessoa vê, com o PIN.
- Treinamentos online: cada treinamento concluído vale +1 ponto no ranking.
- Base de conhecimento Sodexo (Treinamentos → Base de conhecimento): PDF, Word, PowerPoint, fotos e links (páginas, YouTube, Google Drive). A IA lê, resume e separa as regras e números oficiais; o Gerar com IA usa só a base e mostra a fonte de cada pergunta. Arquivos num bucket privado (base-sodexo).
- Meu desempenho: feedback automático individual (pontos fortes, pontos de atenção, de onde vêm os pontos e como subir).

Os dados ficam no Supabase. Os PINs não ficam neste repositório.

- Apresentação: abre em `/a` (ou `/apresentacao/`). Quem abre o link só assiste. A gestão passa os slides em **TV → Apresentação** (passar, voltar, prévia do próximo slide e anotações); a TV segue pelo Supabase (`apresentacao_estado` / `apresentacao_ir`).
