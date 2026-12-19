(() => {
  // 1. Conteúdo completo do curso (8 Módulos x 3 Aulas aprofundadas)
  const COURSE_MODULES = [
    {
      id: 1,
      badge: 'Módulo 01',
      title: 'O Cérebro e a Fisiopatologia do Alzheimer',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 1.1: Proteínas e Sinapses',
          title: 'O que acontece dentro do cérebro na Doença de Alzheimer',
          paragraphs: [
            'A Doença de Alzheimer recebe esse nome em homenagem ao médico alemão Alois Alzheimer, que em 1906 descreveu alterações microscópicas características no cérebro de uma paciente com perda progressiva de memória e linguagem. Hoje sabemos que essas alterações começam silenciosamente anos antes dos primeiros esquecimentos perceptíveis.',
            'Dois processos principais ocorrem no tecido cerebral: o acúmulo de fragmentos de uma proteína chamada beta-amiloide nos espaços entre os neurônios (formando as chamadas placas amiloides) e a alteração de outra proteína dentro dos neurônios chamada tau (formando emaranhados neurofibrilares).',
            'Esses depósitos prejudicam a comunicação nas sinapses — as pontes por onde os sinais elétricos e químicos viajam — e levam à perda gradual de neurônios, começando geralmente pelo hipocampo, estrutura essencial para gravar novas memórias.'
          ],
          bullets: [
            'Placas beta-amiloide se acumulam fora dos neurônios; emaranhados tau se formam dentro deles.',
            'O processo costuma ser lento e progressivo ao longo de anos.',
            'Compreender a base biológica ajuda a família a perceber que comportamentos difíceis vêm da doença, nunca de "teimosia".'
          ],
          callout: {
            title: '💛 Olhar acolhedor',
            text: 'Quando a pessoa pergunta a mesma coisa cinco vezes, não é falta de atenção ou provocação: o hipocampo simplesmente não conseguiu gravar a resposta anterior.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 1.1',
            text: 'Da próxima vez que uma pergunta for repetida, respire fundo antes de responder e lembre-se mentalmente: "Para ela, é a primeira vez que está perguntando".'
          }
        },
        {
          tab: 'Aula 1.2: Tipos de Memória',
          title: 'Por que memórias antigas duram mais que as recentes',
          paragraphs: [
            'Um fenômeno que confunde muito os familiares é ver o idoso lembrar com riqueza de detalhes de uma festa da juventude há 50 anos, mas não lembrar o que comeu no café da manhã há 20 minutos. Isso tem explicação anatômica clara.',
            'As memórias recentes dependem do hipocampo para serem consolidadas. Já as memórias antigas (biográficas) foram transferidas ao longo das décadas para outras áreas do córtex cerebral, ficando mais protegidas no início da doença.',
            'Além disso, existe a memória procedural (hábitos motores como tocar um instrumento, dobrar roupas, rezar uma oração conhecida) e a memória emocional — que permanece ativa até fases muito avançadas. Mesmo que a pessoa esqueça o seu nome ou quem acabou de visitá-la, ela retém por horas a sensação de ter sido bem tratada ou criticada.'
          ],
          bullets: [
            'Memória episódica recente é a primeira a falhar.',
            'Memórias antigas e habilidades motoras antigas resistem por mais tempo.',
            'A memória emocional continua registrando carinho, calma ou tensão no ambiente.'
          ],
          callout: {
            title: '💛 O poder do clima emocional',
            text: 'Mesmo que o familiar não lembre da visita 10 minutos depois que você foi embora, o bem-estar e a tranquilidade gerados pelo encontro permanecem.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 1.2',
            text: 'Converse hoje sobre uma lembrança antiga feliz da juventude do seu familiar, usando fotos ou músicas da época.'
          }
        },
        {
          tab: 'Aula 1.3: Fatores de Risco',
          title: 'Fatores não modificáveis e reserva cognitiva',
          paragraphs: [
            'O principal fator de risco para a Doença de Alzheimer é o avanço da idade — a incidência cresce significativamente após os 65 anos e ainda mais após os 80. O histórico familiar também pode influenciar, embora a forma puramente hereditária de início precoce represente uma parcela pequena dos casos.',
            'Por outro lado, a ciência identificou diversos fatores modificáveis ao longo da vida que protegem o cérebro e fortalecem a chamada reserva cognitiva: escolaridade e aprendizado contínuo, controle rigoroso da hipertensão e do diabetes, tratamento de perda auditiva, prática regular de atividade física, sono adequado e convívio social ativo.',
            'Cuidar da saúde vascular ("o que faz bem para o coração faz bem para o cérebro") é uma das estratégias mais consistentes de prevenção e retardo do declínio cognitivo.'
          ],
          bullets: [
            'Perda auditiva não tratada isola o idoso e acelera o declínio cognitivo.',
            'Atividade física regular melhora o fluxo sanguíneo cerebral.',
            'Estímulo intelectual e laços sociais criam redes neurais alternativas.'
          ],
          callout: {
            title: '💛 Prevenção em qualquer idade',
            text: 'Nunca é tarde para cuidar da audição, controlar a pressão e incentivar caminhadas leves e conversas em grupo.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 1.3',
            text: 'Verifique se há algum exame de rotina atrasado (audição, visão, pressão, glicemia) tanto para o familiar quanto para você.'
          }
        }
      ]
    },
    {
      id: 2,
      badge: 'Módulo 02',
      title: 'Sinais Precoces e Diagnóstico Diferencial',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 2.1: Sinais de Alerta',
          title: 'Os sinais iniciais que merecem avaliação médica',
          paragraphs: [
            'Diferenciar o esquecimento comum da correria do dia a dia de um sinal precoce de demência exige observar frequência e impacto funcional. Um esquecimento isolado não é Alzheimer; um padrão crescente que começa a atrapalhar a autonomia merece atenção.',
            'Entre os principais sinais de alerta estão: perda de memória para fatos recentes, dificuldade para planejar ou resolver problemas cotidianos (como seguir uma receita conhecida ou pagar boletos), desorientação temporal ou espacial, dificuldade para encontrar palavras simples, troca de objetos de lugar (como guardar o ferro de passar na geladeira) e retraimento social.',
            'Mudanças sutis de personalidade — como apatia incomum, desconfiança sem motivo ou irritabilidade em quem sempre foi tranquilo — também podem ser manifestações iniciais.'
          ],
          bullets: [
            'Impacto na autonomia diária é o principal divisor entre esquecimento normal e sinal de alerta.',
            'Apatia e perda de iniciativa às vezes surgem antes mesmo da perda grave de memória.',
            'Quanto mais cedo o diagnóstico, melhor o planejamento familiar.'
          ],
          callout: {
            title: '💛 Evite o "é coisa da idade"',
            text: 'Atribuir todo esquecimento grave à idade atrasa o diagnóstico e impede o tratamento de causas potencialmente reversíveis.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 2.1',
            text: 'Crie um pequeno diário de observações por 1 semana anotando episódios reais (o que aconteceu, horário e contexto) para levar ao médico.'
          }
        },
        {
          tab: 'Aula 2.2: Causas Reversíveis',
          title: 'Nem toda confusão mental é Alzheimer: causas tratáveis',
          paragraphs: [
            'Antes de concluir que um idoso tem Doença de Alzheimer, o médico realiza exames laboratoriais e clínicos para descartar causas reversíveis de perda de memória ou confusão mental.',
            'Deficiência de vitamina B12, alterações da tireoide (hipotireoidismo), infecções silenciosas (especialmente infecção urinária em idosos, que muitas vezes não dá febre, apenas confusão súbita), efeitos colaterais de múltiplos medicamentos, desidratação e depressão grave podem simular um quadro demencial.',
            'Um quadro muito importante é o Delirium (estado confusional agudo): diferente do Alzheimer, que evolui devagar em meses ou anos, o delirium aparece de repente, em horas ou dias, geralmente desencadeado por infecção, dor, internação ou mudança de remédio.'
          ],
          bullets: [
            'Confusão mental que começa de repente (horas/dias) exige avaliação médica urgente para investigar infecções ou delirium.',
            'Depressão no idoso ("pseudodemência") pode causar lentidão e falta de memória tratáveis.',
            'Leve sempre a sacola com TODOS os remédios usados para o médico revisar.'
          ],
          callout: {
            title: '⚠️ Atenção à mudança súbita',
            text: 'Se uma pessoa com Alzheimer piora bruscamente de um dia para o outro, suspeite sempre de infecção urinária, dor, constipação intestinal ou desidratação.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 2.2',
            text: 'Faça uma lista atualizada com nome, dose e horário de todos os medicamentos e suplementos que o paciente utiliza.'
          }
        },
        {
          tab: 'Aula 2.3: A Consulta Médica',
          title: 'Como preparar a família para a avaliação especializada',
          paragraphs: [
            'A investigação costuma ser conduzida por geriatra, neurologista ou psiquiatra, envolvendo entrevista detalhada com o paciente e com um familiar próximo, testes cognitivos de rastreio (como Mini-Exame do Estado Mental ou MoCA), exames de sangue e exames de imagem cerebral (tomografia ou ressonância).',
            'Um cuidado humano fundamental: evite expor ou corrigir o idoso na frente dele durante a consulta ("Doutor, ele não lembra de nada, ontem deixou o fogão ligado!"). Isso gera humilhação e resistência às próximas consultas.',
            'Se precisar relatar situações delicadas, entregue uma folha escrita discretamente ao médico antes ou peça para conversar alguns minutos em particular.'
          ],
          bullets: [
            'Proteja a dignidade do paciente durante o relato clínico.',
            'Exames de imagem ajudam a descartar AVCs, tumores ou hidrocefalia.',
            'Pergunte ao médico sobre metas realistas do tratamento medicamentoso e não medicamentoso.'
          ],
          callout: {
            title: '💛 Dica prática de consultório',
            text: 'Leve um resumo impresso de 1 página com os sintomas observados e entregue ao médico na entrada da sala.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 2.3',
            text: 'Prepare 3 perguntas objetivas que você gostaria de fazer ao médico na próxima consulta.'
          }
        }
      ]
    },
    {
      id: 3,
      badge: 'Módulo 03',
      title: 'Os Estágios da Doença em Profundidade',
      time: 'Leitura: 15 min',
      lessons: [
        {
          tab: 'Aula 3.1: Fase Inicial',
          title: 'Fase leve: preservando autonomia e dignidade',
          paragraphs: [
            'Na fase inicial, a pessoa ainda reconhece seus familiares, mantém hábitos sociais e consegue realizar atividades básicas de autocuidado (tomar banho, vestir-se, comer sozinha). As dificuldades aparecem nas tarefas mais complexas: gerenciar contas bancárias, usar aplicativos, lembrar recados recentes ou dirigir em locais novos.',
            'Muitos pacientes têm consciência parcial de que algo está errado e sentem medo, vergonha ou tristeza. O papel da família aqui é ser uma rede de apoio discreta, sem assumir o controle de tudo de forma brusca.',
            'Este também é o momento ideal para conversar com respeito sobre preferências futuras, organizar documentos, revisar segurança ao volante e inserir rotinas de estimulação.'
          ],
          bullets: [
            'Incentive a pessoa a continuar fazendo o que ainda consegue com segurança.',
            'Use agendas grandes, post-its discretos e organizadores semanais de remédios.',
            'Evite testar a memória da pessoa com perguntas como "você lembra quem veio aqui ontem?".'
          ],
          callout: {
            title: '💛 Regra de ouro na fase leve',
            text: 'Ajude apenas na medida necessária. Fazer tudo pela pessoa antes da hora acelera a perda de autonomia.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 3.1',
            text: 'Identifique 2 tarefas diárias que a pessoa ainda consegue fazer sozinha se receber apenas um pequeno lembrete visual.'
          }
        },
        {
          tab: 'Aula 3.2: Fase Moderada',
          title: 'Fase moderada: reorganizando a rotina e a supervisão',
          paragraphs: [
            'Na fase moderada, a necessidade de supervisão torna-se contínua. A pessoa pode esquecer eventos importantes da própria história, confundir o dia com a noite, ter dificuldade para escolher roupas adequadas ao clima ou precisar de orientação passo a passo no banho.',
            'Também podem surgir alterações de percepção e comportamento: acreditar que alguém escondeu seus objetos, querer "ir para casa" mesmo estando em sua própria casa (na verdade buscando a sensação de segurança da infância) ou ficar inquieta no fim da tarde.',
            'Nessa fase, a flexibilidade emocional do cuidador vale mais do que a rigidez: adaptar horários, simplificar escolhas e acolher sentimentos reduz conflitos pela metade.'
          ],
          bullets: [
            'Ofereça escolhas simples de duas opções ("prefere a camisa azul ou a bege?") em vez de abrir o armário inteiro.',
            'Não deixe a pessoa cozinhar sem supervisão ou sair sozinha sem identificação.',
            'Etiquetas com desenhos ajudam a identificar o banheiro e os cômodos.'
          ],
          callout: {
            title: '💛 Sobre "querer ir para casa"',
            text: 'Quando o idoso diz "quero ir para minha casa", ele busca conforto emocional. Em vez de dizer "você já está em casa!", acolha: "Você sente saudade de lá, né? Tome um chá comigo primeiro".'
          },
          exercise: {
            title: '📝 Exercício de cuidado 3.2',
            text: 'Reduza as opções do guarda-roupa do dia a dia deixando apenas 2 ou 3 conjuntos confortáveis e fáceis de vestir à vista.'
          }
        },
        {
          tab: 'Aula 3.3: Fase Avançada',
          title: 'Fase avançada: conforto, vínculo sensorial e cuidado integral',
          paragraphs: [
            'Na fase avançada, a comunicação verbal torna-se muito reduzida ou ausente, e a pessoa passa a precisar de assistência completa para higiene, alimentação, mudança de posição e locomoção.',
            'Embora pareça distante, a pessoa continua sensível ao tom de voz, ao toque suave, à temperatura do ambiente, aos aromas familiares e à música que marcou sua vida. Falar com carinho antes de tocá-la ou movimentá-la evita sustos e desconforto.',
            'Os cuidados concentram-se em conforto, hidratação, nutrição segura (prevenção de engasgos), cuidados com a pele e prevenção de infecções, contando sempre que possível com orientação de enfermagem, fisioterapia e fonoaudiologia.'
          ],
          bullets: [
            'Sempre avise com voz suave antes de iniciar qualquer cuidado físico ou troca.',
            'Observe expressões faciais e respiração para identificar dor ou desconforto.',
            'A presença tranquila e o segurar a mão comunicam segurança mesmo sem palavras.'
          ],
          callout: {
            title: '💛 Presença é cuidado',
            text: 'Na fase avançada, o cuidado deixa de ser sobre lembrar fatos e passa a ser inteiramente sobre proporcionar paz, conforto e afeto.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 3.3',
            text: 'Monte uma pequena playlist com 5 músicas calmas e afetivas da juventude do paciente para tocar em momentos de descanso.'
          }
        }
      ]
    },
    {
      id: 4,
      badge: 'Módulo 04',
      title: 'Comunicação Empática e Validação Emocional',
      time: 'Leitura: 15 min',
      lessons: [
        {
          tab: 'Aula 4.1: Por que não confrontar',
          title: 'A técnica da Validação Emocional na prática',
          paragraphs: [
            'Nosso instinto natural quando alguém diz algo errado é corrigir: "Não, mãe, o papai já faleceu há dez anos" ou "Eu já te falei que hoje é terça-feira!". No Alzheimer, porém, a correção lógica não corrige a memória — ela apenas reativa a dor do luto ou gera vergonha e defesa.',
            'A Validação Emocional propõe entrar no sentimento da pessoa, em vez de brigar pelos fatos. Se ela pergunta onde está a mãe falecida, provavelmente está sentindo saudade ou insegurança. Responder "Você está com saudade da sua mãe, né? Ela era tão carinhosa. Me conta uma história dela" acalma o coração e desvia o foco da angústia.',
            'Lembre-se: você não está "mentindo por maldade"; está escolhendo a compaixão terapêutica em vez do sofrimento inútil.'
          ],
          bullets: [
            'Aproxime-se pela frente, na altura dos olhos, com expressão serena.',
            'Use frases curtas, diretas e uma instrução por vez.',
            'Valide a emoção ("entendo que você esteja preocupado") e depois redirecione.'
          ],
          callout: {
            title: '💬 O que evitar vs. O que dizer',
            text: 'Evite: "Você já perguntou isso dez vezes!". Prefira: "O almoço vai ficar pronto às 12h, já estou preparando com carinho".'
          },
          exercise: {
            title: '📝 Exercício de cuidado 4.1',
            text: 'Anote 1 frase de correção que costuma escapar no cansaço do dia e escreva uma alternativa acolhedora para usar no lugar.'
          }
        },
        {
          tab: 'Aula 4.2: Perguntas Repetitivas',
          title: 'Lidando com perguntas repetitivas e falsas memórias',
          paragraphs: [
            'Ouvir a mesma pergunta vinte vezes em uma hora testa a paciência de qualquer cuidador. Quando sentir a irritação subir, lembre-se de que muitas perguntas repetitivas escondem ansiedade por trás ("que horas vamos sair?" pode significar "estou com medo de ser esquecido").',
            'Além da resposta calma, use apoios visuais: um quadro branco na sala com "Hoje é quarta-feira • Almoço às 12h • Filha vem às 16h" permite que você aponte gentilmente para o quadro e reduza a insegurança.',
            'Quando surgirem falsas memórias (confabulações — o cérebro preenchendo lacunas com histórias inventadas sem má-fé), não acuse a pessoa de mentir. Apenas acolha o tema e conduza para uma atividade tranquila.'
          ],
          bullets: [
            'Quadros de rotina visíveis reduzem a ansiedade sobre horários.',
            'Se a irritação bater, dê uma pausa de 2 minutos em outro cômodo antes de responder.',
            'Confabulação não é mentira intencional: é o cérebro tentando dar sentido ao vazio.'
          ],
          callout: {
            title: '💛 Cuidando do seu tom de voz',
            text: 'Pessoas com Alzheimer leem muito mais o tom da nossa voz e a expressão do nosso rosto do que o significado exato das palavras.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 4.2',
            text: 'Coloque um pequeno quadro ou folha visível na cozinha com o dia da semana e os principais horários do dia.'
          }
        },
        {
          tab: 'Aula 4.3: Recusa ao Banho',
          title: 'Como conduzir banho e higiene sem brigas',
          paragraphs: [
            'A recusa ao banho é uma das situações que mais geram desgaste em casa. Para quem tem Alzheimer, o banho envolve frio, nudez (vulnerabilidade), barulho de água e sensação de perda de controle. Dizer "está na hora do banho porque você está sujo" costuma gerar recusa imediata.',
            'Prepare o ambiente antes de chamar: deixe o banheiro aquecido, toalha macia à mão, luz agradável e música suave. Em vez de perguntar "você quer tomar banho?" (que convida ao "não"), use convites gentis: "Já deixei a água quentinha para você relaxar, vamos lá?".',
            'Se houver muita resistência em um dia específico, respeite o limite, faça higiene parcial com lenços ou pano morno e tente novamente em outro horário — sem transformar a higiene em uma guerra.'
          ],
          bullets: [
            'Mantenha a privacidade cobrindo partes do corpo com uma toalha enquanto lava outras.',
            'Use sabonete líquido suave e cadeira higiênica antiderrapante para dar segurança.',
            'Escolha o horário do dia em que o paciente costuma estar mais calmo e descansado.'
          ],
          callout: {
            title: '💛 Segurança e respeito',
            text: 'Nunca force o banho à força salvo risco médico imediato; a confiança perdida demora dias para ser reconstruída.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 4.3',
            text: 'Observe em qual horário do dia seu familiar está mais receptivo e teste associar o banho a uma música relaxante.'
          }
        }
      ]
    },
    {
      id: 5,
      badge: 'Módulo 05',
      title: 'Manejo de Alterações Comportamentais',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 5.1: Pôr do Sol',
          title: 'Síndrome do Pôr do Sol (agitação ao entardecer)',
          paragraphs: [
            'Muitas famílias notam que, por volta das 16h30 ou 17h, o paciente fica subitamente mais confuso, ansioso, andando pela casa ou querendo sair. Esse fenômeno é chamado de Síndrome do Pôr do Sol (Sundowning).',
            'Ele está ligado ao cansaço acumulado do dia, à redução da luz natural (que aumenta sombras e dificulta a percepção do ambiente) e a alterações no relógio biológico cerebral.',
            'Para prevenir, exponha a pessoa à luz solar pela manhã, evite cochilos longos no fim da tarde, reduza cafeína após o almoço e acenda as luzes da casa ANTES de escurecer, fechando cortinas para evitar reflexos assustadores nos vidros.'
          ],
          bullets: [
            'Acenda as luzes internas antes que o sol se ponha completamente.',
            'Reduza barulhos de TV agitada ou excesso de pessoas no fim da tarde.',
            'Ofereça uma atividade calma (dobrar panos, ouvir música, tomar chá descafeinado).'
          ],
          callout: {
            title: '💡 Prevenção luminosa',
            text: 'Boa iluminação no fim da tarde elimina sombras que podem ser confundidas com vultos ou ameaças.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 5.1',
            text: 'Experimente acender as luzes da sala às 17h durante os próximos 5 dias e observe se a agitação noturna diminui.'
          }
        },
        {
          tab: 'Aula 5.2: Desconfiança',
          title: 'Lidando com acusações de roubo e desconfiança',
          paragraphs: [
            'Quando uma pessoa com Alzheimer esconde a carteira ou as joias para "proteger" e depois esquece onde guardou, a conclusão lógica do cérebro dela é: "alguém entrou aqui e roubou". Muitas vezes a acusação recai justamente sobre o cuidador mais dedicado.',
            'Por mais doloroso que seja ouvir isso, não leve para o lado pessoal e não tente provar sua inocência discutindo. Em vez disso, alie-se a ela: "Puxa, que chato que sumiu! Vamos procurar juntos?".',
            'Com o tempo, você descobrirá os "esconderijos favoritos" da pessoa (embaixo do colchão, dentro de sapatos, no meio das roupas dobradas). Ter cópias de chaves e documentos guardadas fora do alcance evita crises.'
          ],
          bullets: [
            'Nunca leve acusações para o lado pessoal: é a insegurança da memória falhando.',
            'Procure junto com a pessoa e "encontre" o objeto sem dar sermão.',
            'Guarde documentos originais e cartões em local seguro.'
          ],
          callout: {
            title: '💛 Proteção emocional',
            text: 'Lembre-se de todo o esforço e amor que você entrega diariamente; a doença não apaga o seu valor como cuidador.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 5.2',
            text: 'Mapeie 3 locais onde o paciente costuma guardar objetos e confira sempre as lixeiras antes de esvaziá-las.'
          }
        },
        {
          tab: 'Aula 5.3: Perambulação',
          title: 'Prevenindo saídas desacompanhadas e perambulação',
          paragraphs: [
            'A vontade de caminhar sem rumo ou tentar sair de casa pode surgir por tédio, excesso de energia, desconforto físico (vontade de ir ao banheiro, dor) ou busca por um lugar do passado.',
            'Garanta caminhadas seguras acompanhadas durante o dia. Em casa, instale trincos discretos em posição mais alta ou mais baixa nas portas externas, coloque campainhas/sensores de abertura de porta e mantenha uma pulseira ou etiqueta na roupa com nome e telefone de contato.',
            'Tenha sempre uma foto recente e nítida da pessoa no celular caso ela se afaste em algum momento.'
          ],
          bullets: [
            'Pulseira de identificação com telefone do responsável é proteção essencial.',
            'Sensores simples de porta avisam imediatamente quando a porta externa abre.',
            'Camuflar a maçaneta ou usar cortina da cor da parede reduz o impulso de sair.'
          ],
          callout: {
            title: '⚠️ Investigar necessidades básicas',
            text: 'Quando a pessoa anda de um lado para o outro inquieta, verifique primeiro se ela quer ir ao banheiro, está com fome, sede ou calor.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 5.3',
            text: 'Providencie hoje uma identificação simples com nome e telefone de emergência para colocar na bolsa, carteira ou pulseira do familiar.'
          }
        }
      ]
    },
    {
      id: 6,
      badge: 'Módulo 06',
      title: 'Casa Segura, Rotina, Sono e Nutrição',
      time: 'Leitura: 15 min',
      lessons: [
        {
          tab: 'Aula 6.1: Casa Segura',
          title: 'Checklist cômodo a cômodo para evitar quedas e acidentes',
          paragraphs: [
            'Quedas em idosos são uma das principais causas de internação e perda rápida de mobilidade. Adaptar a casa não precisa transformá-la em um hospital — basta eliminar armadilhas silenciosas.',
            'Na sala e corredores: retire tapetes soltos e fios elétricos no caminho, melhore a iluminação e deixe passagens livres. No banheiro: instale barras de apoio firmes ao lado do vaso e dentro do box, use piso ou tapete antiderrapante bem fixado e assento elevado se necessário.',
            'Na cozinha: considere válvulas de segurança no gás ou fogão por indução em fases mais avançadas, e guarde produtos de limpeza e medicamentos em armários com trava.'
          ],
          bullets: [
            'Luzes noturnas de tomada no trajeto quarto-banheiro previnem quedas de madrugada.',
            'Prefira calçados fechados com solado antiderrapante em vez de chinelos soltos.',
            'Contraste de cor ajuda: tampa do vaso colorida contrastando com piso claro.'
          ],
          callout: {
            title: '🏡 Segurança discreta',
            text: 'Faça uma caminhada pela casa na altura dos olhos do idoso procurando qualquer obstáculo, degrau pouco visível ou quina perigosa.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 6.1',
            text: 'Retire hoje pelo menos 2 tapetes soltos ou obstáculos do caminho entre o quarto e o banheiro.'
          }
        },
        {
          tab: 'Aula 6.2: Alimentação e Disfagia',
          title: 'Nutrição prática, hidratação e atenção aos engasgos',
          paragraphs: [
            'Com a evolução do Alzheimer, a pessoa pode esquecer que já comeu ou, ao contrário, perder o interesse pela comida por alteração do paladar e olfato. Servir um prato por vez (em vez de travessas variadas na mesa) facilita o foco na refeição.',
            'Pratos lisos de cor contrastante com a comida (ex: prato azul ou amarelo para arroz claro) ajudam quem tem dificuldade visual. Ofereça pequenas quantidades de água várias vezes ao dia, pois idosos sentem menos sede.',
            'Em fases mais avançadas, atenção redobrada à disfagia (dificuldade para engolir): tosse durante ou após comer, voz "molhada" ou restos de comida acumulados na bochecha exigem avaliação de fonoaudiólogo para adaptar consistências com segurança.'
          ],
          bullets: [
            'Mantenha o paciente sempre bem sentado (90 graus) ao comer e por 30 minutos depois.',
            'Alimentos em formato de "finger food" (tirinhas fáceis de pegar com a mão) preservam autonomia.',
            'Evite misturar líquidos e sólidos na mesma colherada se houver risco de engasgo.'
          ],
          callout: {
            title: '⚠️ Sinal de alerta na deglutição',
            text: 'Tosse frequente ao beber água ou comer é sinal importante para procurar avaliação fonoaudiológica.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 6.2',
            text: 'Crie o hábito de oferecer meio copo de água em momentos fixos (ao acordar, meio da manhã, após cochilo, meio da tarde).'
          }
        },
        {
          tab: 'Aula 6.3: Higiene do Sono',
          title: 'Organizando o dia para noites mais tranquilas',
          paragraphs: [
            'Noites em claro esgotam rapidamente toda a família. A qualidade do sono noturno começa a ser construída logo pela manhã: abrir janelas para entrar luz solar, estimular movimento leve e evitar cochilos de duas horas durante a tarde ajudam a regular o ciclo sono-vigília.',
            'À noite, diminua gradualmente as luzes e os sons uma hora antes de deitar. Verifique se o quarto está em temperatura confortável, se a roupa não aperta e se o paciente foi ao banheiro antes de dormir.',
            'Caso a inversão dia-noite persista causando sofrimento, converse com o médico sobre estratégias seguras antes de usar qualquer medicação para dormir.'
          ],
          bullets: [
            'Luz natural pela manhã é o regulador mais poderoso do relógio biológico.',
            'Evite telas, notícias violentas e cafeína no período noturno.',
            'Rotina noturna repetida na mesma sequência sinaliza ao cérebro que é hora de descansar.'
          ],
          callout: {
            title: '💛 Dormir bem protege o cuidador',
            text: 'Se o paciente acorda muito à noite, busque revezamento familiar ou apoio noturno sempre que possível.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 6.3',
            text: 'Estabeleça uma sequência simples de 3 passos para antes de dormir (ex: ir ao banheiro, trocar para pijama confortável, ouvir música calma).'
          }
        }
      ]
    },
    {
      id: 7,
      badge: 'Módulo 07',
      title: 'Estimulação Cognitiva, Música e Afeto',
      time: 'Leitura: 13 min',
      lessons: [
        {
          tab: 'Aula 7.1: Atividades com Sentido',
          title: 'Como estimular sem frustrar ou infantilizar',
          paragraphs: [
            'O maior erro na estimulação cognitiva é dar atividades difíceis demais (que fazem a pessoa se sentir incapaz) ou infantis demais (como livrinhos de colorir de criança para um adulto orgulhoso de sua história).',
            'As melhores atividades são aquelas conectadas à vida real e às habilidades preservadas: ajudar a separar feijão, dobrar guardanapos, regar plantas, organizar fotos antigas em um álbum, cantar músicas conhecidas ou fazer caminhadas curtas observando árvores e flores.',
            'O objetivo não é "testar" nem "dar aula", mas gerar senso de utilidade, pertencimento e prazer compartilhado.'
          ],
          bullets: [
            'Adapte a atividade ao nível atual: se houver frustração, simplifique imediatamente.',
            'Sentir-se útil ("você pode me ajudar a dobrar estas toalhas?") eleva a autoestima.',
            'Sessões curtas de 15 a 25 minutos funcionam melhor que longas.'
          ],
          callout: {
            title: '💛 Foco no processo, não no resultado',
            text: 'Se as toalhas ficarem dobradas tortas, agradeça com carinho. O valor está na participação, não na perfeição.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 7.1',
            text: 'Convide hoje seu familiar para uma pequena tarefa compartilhada de 10 minutos sem pressa.'
          }
        },
        {
          tab: 'Aula 7.2: O Poder da Música',
          title: 'Musicoterapia e memórias afetivas preservadas',
          paragraphs: [
            'Diversos estudos em neurociência mostram que áreas cerebrais ligadas à memória musical e às emoções permanecem surpreendentemente preservadas mesmo quando a fala já está bastante comprometida.',
            'Ouvir músicas marcantes dos 15 aos 30 anos de idade frequentemente desperta sorrisos, movimento rítmico dos pés, canto espontâneo e redução imediata da ansiedade. A música também ajuda a conduzir momentos difíceis como o banho ou o fim da tarde.',
            'Observe a reação: se alguma música gerar tristeza intensa ou agitação, troque por melodias alegres ou serenas.'
          ],
          bullets: [
            'Músicas da juventude têm maior impacto emocional positivo.',
            'Cantar junto fortalece o vínculo sem exigir memória recente.',
            'Use fones confortáveis ou caixa de som suave em volume moderado.'
          ],
          callout: {
            title: '🎵 Farmácia musical',
            text: 'Tenha duas playlists salvas: uma animada para estimular pela manhã e uma calma para acalmar ao entardecer.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 7.2',
            text: 'Descubra com familiares quais eram os 3 cantores ou estilos favoritos do paciente na juventude e coloque para tocar hoje.'
          }
        },
        {
          tab: 'Aula 7.3: Caixa de Memórias',
          title: 'Criando uma Caixa de Memórias e Reminiscência',
          paragraphs: [
            'Uma Caixa de Memórias é um recurso simples e emocionante: uma caixa bonita contendo objetos ligados à trajetória da pessoa — fotografias grandes com nomes escritos atrás, um perfume conhecido, uma medalha, uma receita manuscrita, um tecido macio ou lembranças de viagens.',
            'Explorar esses objetos juntos estimula conversas afetivas, desperta sentidos (tato, olfato, visão) e ajuda novos cuidadores profissionais a conhecerem quem aquela pessoa foi antes da doença.',
            'Você pode usar essa caixa nos momentos de agitação como uma ponte segura para conversas tranquilas.'
          ],
          bullets: [
            'Escreva no verso das fotos quem são as pessoas e o ano aproximado.',
            'Objetos táteis (tecido, madeira, terço, ferramenta leve) conectam mesmo sem fala.',
            'Ajuda toda a família a lembrar da história completa da pessoa, além do diagnóstico.'
          ],
          callout: {
            title: '💛 Honrando a biografia',
            text: 'A Doença de Alzheimer muda muitas capacidades, mas não apaga a história e a dignidade de quem viveu décadas.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 7.3',
            text: 'Separe 5 objetos ou fotos significativas e monte a primeira versão da Caixa de Memórias.'
          }
        }
      ]
    },
    {
      id: 8,
      badge: 'Módulo 08',
      title: 'Cuidando de Quem Cuida e Rede de Apoio',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 8.1: Sobrecarga do Cuidador',
          title: 'Reconhecendo os sinais de exaustão antes do colapso',
          paragraphs: [
            'Cuidar de alguém com Alzheimer por meses ou anos sem descanso é uma das jornadas físicas e emocionais mais exigentes que existem. Muitos cuidadores principais adoecem antes mesmo do paciente porque sentem culpa ao pensar em si mesmos.',
            'Fique atento aos sinais de sobrecarga: insônia persistente, dores musculares frequentes, choro fácil, impaciência com o paciente seguida de culpa profunda, isolamento de amigos e sensação de estar preso sem saída.',
            'Reconhecer que você está no limite não é falta de amor — é sinal de que você é humano e precisa de apoio para continuar cuidando com saúde.'
          ],
          bullets: [
            'Cuidar da sua própria saúde médica e psicológica é parte do cuidado com o paciente.',
            'A culpa do cuidador é comum, mas não deve impedir você de descansar.',
            'Grupos de apoio de familiares aliviam a solidão e trazem soluções práticas.'
          ],
          callout: {
            title: '💛 Lembrete do avião',
            text: 'Em qualquer emergência, primeiro colocamos a máscara de oxigênio em nós mesmos para depois conseguir ajudar quem amamos.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 8.1',
            text: 'Reserve hoje um bloco inegociável de 30 minutos na sua semana apenas para você descansar, caminhar ou fazer algo que gosta.'
          }
        },
        {
          tab: 'Aula 8.2: Divisão Familiar',
          title: 'Como pedir ajuda e organizar tarefas na família',
          paragraphs: [
            'É muito comum que todo o peso do cuidado recaia sobre apenas um familiar ("quem mora mais perto" ou "quem tem mais jeito"), enquanto os outros se afastam por não saberem como lidar com a doença.',
            'Em vez de pedir ajuda vaga ("preciso de apoio"), faça pedidos específicos e concretos: "Você pode ficar com a mamãe toda quarta das 14h às 17h para eu ir ao médico?" ou "Você pode assumir a compra dos remédios e fraldas todo mês?".',
            'Quem mora longe também pode contribuir financeiramente, organizando consultas online, pesquisando benefícios ou assumindo finais de semana combinados com antecedência.'
          ],
          bullets: [
            'Pedidos claros e com horário definido têm muito mais chance de serem aceitos.',
            'Reuniões familiares objetivas evitam ressentimentos acumulados.',
            'Aceite ajuda imperfeita: o outro familiar pode fazer diferente de você, e tudo bem se houver segurança.'
          ],
          callout: {
            title: '🤝 Trabalho em equipe',
            text: 'Cuidar de uma pessoa com Alzheimer é uma maratona, não uma corrida de 100 metros. Revezamento é sobrevivência.'
          },
          exercise: {
            title: '📝 Exercício de cuidado 8.2',
            text: 'Escolha UMA tarefa prática (compras, acompanhar em exame, ficar 2 horas no sábado) e peça ajuda específica a um familiar ou amigo esta semana.'
          }
        },
        {
          tab: 'Aula 8.3: Direitos e Planejamento',
          title: 'Planejamento legal, direitos e cuidados de conforto',
          paragraphs: [
            'Conhecer os direitos do paciente com demência reduz o peso financeiro e burocrático sobre a família. Dependendo da legislação e da situação clínica, podem existir benefícios previdenciários, isenções fiscais em casos específicos, acesso a fraldas ou medicamentos pelo sistema público e prioridade legal em atendimentos.',
            'Conversar ainda nas fases iniciais sobre procurações, organização bancária e desejos de cuidado (diretivas antecipadas de vontade) evita conflitos judiciais e decisões angustiantes no futuro.',
            'Por fim, lembre-se de que cuidados paliativos não significam "não ter mais o que fazer": significam oferecer o máximo de conforto, alívio de dor, dignidade e acolhimento à pessoa e à família em todas as etapas.'
          ],
          bullets: [
            'Busque orientação com assistente social ou advogado previdenciário sobre direitos aplicáveis ao seu caso.',
            'Mantenha laudos médicos atualizados e organizados em uma pasta.',
            'Conforto, dignidade e presença amorosa são os maiores presentes que uma família pode oferecer.'
          ],
          callout: {
            title: '🎉 Parabéns por concluir o curso!',
            text: 'Você percorreu os 8 módulos do curso Memória & Cuidado. Volte a estas aulas sempre que precisar de força, ideias práticas ou acolhimento.'
          },
          exercise: {
            title: '📝 Exercício final 8.3',
            text: 'Organize em uma única pasta física ou digital os documentos principais, laudos e receitas atualizadas do seu familiar.'
          }
        }
      ]
    }
  ];

  // 2. Barra de progresso e navbar ao rolar
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
    navbar.classList.toggle('scrolled', scrollTop > 40);
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // 3. Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((el) => {
    el.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 5. Contador animado
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const start = performance.now();

        const step = (now) => {
          const p = Math.min((now - start) / 1200, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
        statsObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.stat-val').forEach((el) => statsObserver.observe(el));

  // 6. Abas interativas dos Estágios do Alzheimer
  const stageTabs = document.querySelectorAll('.stage-tab');
  const stageContents = document.querySelectorAll('.stage-content');

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.stage;
      stageTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      stageContents.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.panel === target);
      });
    });
  });

  // 7. Sala de Aula Interativa (8 Módulos x 3 Aulas)
  const STORAGE_KEY = 'curso_alzheimer_modulos_v2';
  let completed = [];
  try {
    completed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    completed = [];
  }

  let currentModuleIdx = 0;
  let currentLessonIdx = 0;

  const moduleNavList = document.getElementById('moduleNavList');
  const readerModuleBadge = document.getElementById('readerModuleBadge');
  const readerTime = document.getElementById('readerTime');
  const readerModuleTitle = document.getElementById('readerModuleTitle');
  const lessonTabs = document.getElementById('lessonTabs');
  const lessonArticle = document.getElementById('lessonArticle');
  const prevLessonBtn = document.getElementById('prevLessonBtn');
  const nextLessonBtn = document.getElementById('nextLessonBtn');
  const completeModuleBtn = document.getElementById('completeModuleBtn');

  const courseProgressText = document.getElementById('courseProgressText');
  const courseProgressFill = document.getElementById('courseProgressFill');
  const heroProgressPct = document.getElementById('heroProgressPct');
  const heroProgressFill = document.getElementById('heroProgressFill');

  const updateProgressBars = () => {
    const total = COURSE_MODULES.length;
    const count = completed.length;
    const pct = Math.round((count / total) * 100);
    courseProgressText.textContent = `${count} de ${total} módulos concluídos`;
    courseProgressFill.style.width = `${pct}%`;
    heroProgressPct.textContent = `${pct}%`;
    heroProgressFill.style.width = `${pct}%`;
  };

  const renderSidebar = () => {
    moduleNavList.innerHTML = '';
    COURSE_MODULES.forEach((mod, idx) => {
      const isDone = completed.includes(mod.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mod-nav-btn${idx === currentModuleIdx ? ' active' : ''}`;
      btn.innerHTML = `
        <span class="mod-nav-meta">
          <span>${mod.badge}</span>
          <span>${isDone ? '✓ Concluído' : '3 aulas'}</span>
        </span>
        <span class="mod-nav-title">${mod.title}</span>
      `;
      btn.addEventListener('click', () => {
        currentModuleIdx = idx;
        currentLessonIdx = 0;
        renderCourse();
      });
      moduleNavList.appendChild(btn);
    });
  };

  const renderReader = () => {
    const mod = COURSE_MODULES[currentModuleIdx];
    const lesson = mod.lessons[currentLessonIdx];
    const isDone = completed.includes(mod.id);

    readerModuleBadge.textContent = mod.badge;
    readerTime.textContent = mod.time;
    readerModuleTitle.textContent = mod.title;

    lessonTabs.innerHTML = '';
    mod.lessons.forEach((l, lIdx) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `lesson-tab${lIdx === currentLessonIdx ? ' active' : ''}`;
      tab.textContent = l.tab;
      tab.addEventListener('click', () => {
        currentLessonIdx = lIdx;
        renderReader();
      });
      lessonTabs.appendChild(tab);
    });

    const paragraphsHtml = lesson.paragraphs.map((p) => `<p>${p}</p>`).join('');
    const bulletsHtml = lesson.bullets.map((b) => `<li>${b}</li>`).join('');

    lessonArticle.innerHTML = `
      <h4>${lesson.title}</h4>
      ${paragraphsHtml}
      <ul>${bulletsHtml}</ul>
      <div class="callout-box">
        <strong>${lesson.callout.title}</strong>
        <p>${lesson.callout.text}</p>
      </div>
      <div class="exercise-box">
        <strong>${lesson.exercise.title}</strong>
        <p>${lesson.exercise.text}</p>
      </div>
    `;

    prevLessonBtn.disabled = currentModuleIdx === 0 && currentLessonIdx === 0;
    nextLessonBtn.disabled =
      currentModuleIdx === COURSE_MODULES.length - 1 &&
      currentLessonIdx === mod.lessons.length - 1;

    completeModuleBtn.classList.toggle('completed', isDone);
    completeModuleBtn.textContent = isDone ? '✓ Módulo concluído' : 'Marcar módulo como concluído';
  };

  const renderCourse = () => {
    updateProgressBars();
    renderSidebar();
    renderReader();
  };

  prevLessonBtn.addEventListener('click', () => {
    if (currentLessonIdx > 0) {
      currentLessonIdx--;
    } else if (currentModuleIdx > 0) {
      currentModuleIdx--;
      currentLessonIdx = COURSE_MODULES[currentModuleIdx].lessons.length - 1;
    }
    renderCourse();
  });

  nextLessonBtn.addEventListener('click', () => {
    const mod = COURSE_MODULES[currentModuleIdx];
    if (currentLessonIdx < mod.lessons.length - 1) {
      currentLessonIdx++;
    } else if (currentModuleIdx < COURSE_MODULES.length - 1) {
      currentModuleIdx++;
      currentLessonIdx = 0;
    }
    renderCourse();
  });

  completeModuleBtn.addEventListener('click', () => {
    const modId = COURSE_MODULES[currentModuleIdx].id;
    if (completed.includes(modId)) {
      completed = completed.filter((id) => id !== modId);
    } else {
      completed.push(modId);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignora se storage estiver bloqueado
    }
    renderCourse();
  });

  renderCourse();

  // 8. FAQ
  document.querySelectorAll('#faqAccordion .faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  // 9. Canvas suave de luzes flutuantes
  const canvas = document.getElementById('memoryCanvas');
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && ctx && !prefersReduced) {
    let w = 0;
    let h = 0;
    const orbs = [];

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < 24; i++) {
      orbs.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 4 + 2,
        vy: -(Math.random() * 0.35 + 0.15),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.45 + 0.15
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      orbs.forEach((orb) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.y < -20) {
          orb.y = h + 20;
          orb.x = Math.random() * w;
        }
        if (orb.x < -20) orb.x = w + 20;
        if (orb.x > w + 20) orb.x = -20;

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * 5);
        grad.addColorStop(0, `rgba(240, 201, 122, ${orb.alpha})`);
        grad.addColorStop(1, 'rgba(240, 201, 122, 0)');

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }
})();
