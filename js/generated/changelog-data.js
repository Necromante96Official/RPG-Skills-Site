/* Gerado por tools/build.py a partir de release-notes/*.md. Não edite à mão. */
window.RPG_CHANGELOG = [
 {
  "version": "5.5",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 43,
  "pt": {
   "title": "🧭 Atualização 5.5 - RPG Skills 🧭",
   "intro": "Os recursos que o RPG Skills já tinha ficaram mais inteligentes e mais justos. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "🆕",
     "items": [
      {
       "label": "Falta no assentamento:",
       "text": "a Visão geral da Janela Reino junta o que os colonos pedem e ainda falta, com o nome de quem espera."
      },
      {
       "label": "Troca de traço:",
       "text": "na nova aba Traços do colono, pague moedas, receba 3 traços sorteados e escolha um. Cada nível do Mestre dos Reinos dá 10% de desconto, até 50%. Você também pode proteger traços, para que a limpeza automática nunca os tire."
      },
      {
       "label": "Banco da Riqueza:",
       "text": "com o Mestre da Riqueza, guarde moedas na Loja e receba juros todo dia: 0,5% no nível 1, até 3% no nível 5. O cofre guarda 10 mil moedas por nível."
      },
      {
       "label": "Mestre das Relíquias 5:",
       "text": "use duas cópias do mesmo acessório. A segunda vale metade do efeito."
      },
      {
       "label": "Máquinas:",
       "text": "passar o mouse mostra o progresso, o combustível, a entrada e a saída, sem abrir. Com o Mestre das Máquinas, mostra também quanto tempo falta."
      },
      {
       "label": "Quadros na tela:",
       "text": "os objetivos da história e os itens acompanhados no Compêndio (agora vários de uma vez) têm cada um o seu quadro compacto. Arraste para onde quiser e minimize: fica só o ícone, e um clique abre de novo. O jogo lembra onde você deixou."
      },
      {
       "label": "Recordes dos chefes:",
       "text": "o Compêndio guarda o seu melhor tempo contra cada chefe, e a vitória solta fogos no lugar da luta (dá para desligar)."
      },
      {
       "label": "Dica do item:",
       "text": "mostra até quantos cabem na pilha."
      },
      {
       "label": "Mestre da Natureza, colmeias:",
       "text": "passar o mouse numa colmeia mostra até onde as abelhas polinizam, com um círculo no chão."
      },
      {
       "label": "Colonos:",
       "text": "a lista da Janela Reino ganhou o filtro \"Traço Bônus\"."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Melhorias",
     "icon": "✨",
     "items": [
      {
       "label": "Mestre dos Reinos 2, acessórios para o grupo:",
       "text": "os colonos do seu grupo recebem só os números de combate dos seus acessórios (dano, crítico, defesa, velocidade e vida). O acessório que mexe na resiliência fica todo de fora, porque ela é só sua. Trocar de acessório várias vezes seguidas não pesa mais: o grupo recebe a troca em até 5 segundos."
      },
      {
       "label": "Baús:",
       "text": "o ícone automático acompanha o que os colonos e os funis põem e tiram, e você escolhe de quantos blocos ele aparece (3 a 15). No Compêndio, o botão \"Encontrar\" mostra por 10 segundos o baú mais perto que tem o item, com seta e distância."
      },
      {
       "label": "Rolagem nos baús:",
       "text": "baús com slots comprados agora mostram a barra de rolagem e o filtro por tipo desde a primeira compra."
      },
      {
       "label": "Fabricar com o assentamento inteiro:",
       "text": "nova opção para as estações usarem todos os baús do assentamento, respeitando os baús privados. A expansão da vila na Loja também paga com a mochila e os baús."
      },
      {
       "label": "Filtro de Lixo:",
       "text": "itens encantados ficam com você mesmo quando o tipo está marcado como lixo (dá para desligar). A janela mostra quanto você já vendeu desde que entrou, e um aviso aparece quando as moedas não cabem na mochila."
      },
      {
       "label": "Receitas extras:",
       "text": "dá para ligar e desligar por tipo (armadilhas, bombas, decoração e acessórios), e chegaram as bombas e as decorações que faltavam."
      },
      {
       "label": "Mestre das Cavernas:",
       "text": "o Minerador de Veios começa com veios de 8 blocos e cresce a cada nível, até 32 no nível 5. A quebra se espalha por alguns instantes, sem travar. No nível 3, cavelings que carregam minério brilham. A luz dos acessórios agora cresce a cada nível e chega ao máximo no nível 5. A Bolsa do Explorador e o capacete de minerador também iluminam; dá para incluir outros itens no arquivo de opções do mod."
      },
      {
       "label": "Mestre Atirador:",
       "text": "no nível 3, armas de fogo causam 25% a mais de dano (ajustável)."
      },
      {
       "label": "Mestre da Vitalidade 5:",
       "text": "ao renascer, o jogo pergunta se você quer voltar onde caiu. Você tem cerca de 30 segundos para responder; sem resposta, fica onde renasceu."
      },
      {
       "label": "Mestre do Loot:",
       "text": "dá para ajustar a força do multiplicador para cada tipo: bichos, chefes, pedras e minérios, colheita e madeira."
      },
      {
       "label": "Mestre Arcano:",
       "text": "no nível 3 você já escolhe o encantamento no Mago pelo preço cheio; no 4, pela metade; no 5, de graça. A lista mostra o que cada encantamento dá."
      },
      {
       "label": "XP dos aliados:",
       "text": "quando um colono do seu grupo de aventura ou um lacaio da Necromancia dá o golpe final, o XP do abate vai para você."
      },
      {
       "label": "Números de dano:",
       "text": "golpe normal branco, crítico vermelho, que salta e treme na tela (dá para desligar a animação)."
      },
      {
       "label": "Mestre das Máquinas:",
       "text": "o combustível dura mais em todas as máquinas que queimam algo. Fora de um assentamento, vale o maior nível entre os jogadores perto da máquina. Cada máquina pode voltar ao ritmo normal do jogo nas opções."
      },
      {
       "label": "Mestre do Rancho:",
       "text": "no nível 4, o bicho de estimação busca os itens do chão para você; no nível 5, dá para montar o thrumbo."
      },
      {
       "label": "Mestre da Natureza:",
       "text": "passar o mouse em mudas e árvores frutíferas também mostra quanto falta."
      },
      {
       "label": "Mestre dos Reinos 1:",
       "text": "os colonos ganham mais velocidade em pisos e caminhos a cada nível, de 50% no nível 1 a 100% no nível 5."
      },
      {
       "label": "Mestre dos Reinos 3:",
       "text": "as lojas têm 1,5 vez o estoque no nível 3, 2 vezes no nível 4 e 3 vezes no nível 5. O que já foi reabastecido continua à venda, mesmo depois de sair do mundo ou perder o bônus."
      },
      {
       "label": "Colonos de combate:",
       "text": "quem tem traço de combate já escolhe arma e armadura da classe dele, sem você precisar marcar. A sua escolha na Janela Reino continua valendo acima disso."
      },
      {
       "label": "Traços:",
       "text": "os traços de combate e de trabalho ganharam a faixa roxa \"Bônus\". O colono recém-contratado já chega priorizando o trabalho que combina com o traço dele; depois disso, as prioridades são suas."
      },
      {
       "label": "Aba Produção:",
       "text": "agora mostra quanto os colonos fazem e quanto gastam de cada item por minuto (colheita, pesca, fabricação e refeições) e em quanto tempo a comida guardada acaba."
      },
      {
       "label": "Mais leve:",
       "text": "o bônus de piso do Mestre dos Reinos, a polinização do Mestre da Natureza, a luz dos acessórios com vários jogadores na tela, os colonos no ápice do Mestre dos Reinos e os números de dano contínuo gastam menos do jogo."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Armas com melhorias diferentes na mesma pilha:",
       "text": "duas armas ou armaduras com o mesmo encantamento e nível de melhoria diferente podiam virar uma pilha só. Agora cada nível de melhoria fica separado."
      },
      {
       "label": "Assentamento dos outros:",
       "text": "o Minerador em Veio, o Minerador Explosivo e a montaria do Mestre do Rancho não quebram mais blocos nem montam animais num assentamento privado de outro jogador."
      },
      {
       "label": "Renascer onde caiu:",
       "text": "se o lugar da morte não existe mais (uma incursão já fechada, por exemplo), você renasce no lugar normal. Ao voltar onde caiu, você fica 3 segundos sem levar dano. Num servidor com nível máximo de classe menor que 5, o último nível do Mestre da Vitalidade já dá a vida cheia e o renascer onde caiu."
      },
      {
       "label": "Comida longe de você:",
       "text": "a comida num baú longe (que ficou um tempo sem ser carregado) agora perde uma unidade por vez que estragou nesse tempo, e não só uma."
      },
      {
       "label": "Incinerador:",
       "text": "com o Mestre das Máquinas, o incinerador queima sempre o pacote que começou a queimar, e não um pacote de outro espaço."
      },
      {
       "label": "Busca de baús do Compêndio:",
       "text": "a contagem dos baús por perto não deixa mais de fora os baús ao sul, ficou mais leve e começa pelos baús mais perto."
      },
      {
       "label": "Crédito no chefe:",
       "text": "o aviso no chat começa por quem mais bateu. O golpe final conta só a vida que faltava ao chefe, e o dano nas partes do corpo de chefes compridos conta para o chefe."
      },
      {
       "label": "Traços dos colonos:",
       "text": "ligar a opção \"traços combinam com a profissão\" agora vale na hora para todos os colonos que já existem."
      },
      {
       "label": "Fornalha sem lenha:",
       "text": "com o Mestre das Máquinas, a fornalha trabalhava de graça mesmo sem combustível. Agora ela precisa de lenha, que continua durando mais."
      },
      {
       "label": "Itens iguais que não juntavam:",
       "text": "um item já multiplicado pelo Mestre do Loot podia não empilhar com os outros. Isso acabou."
      },
      {
       "label": "Ajustes que sumiam ao fechar o mundo:",
       "text": "o modo de equipamento do assentamento inteiro, o \"Sempre liberar\" dos pedidos de equipamento e os espaços extras de Pedras do Caminho podiam se perder ao sair. Agora ficam guardados."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🧭 Update 5.5 - RPG Skills 🧭",
   "intro": "The features RPG Skills already had got smarter and fairer. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "New",
     "icon": "🆕",
     "items": [
      {
       "label": "Missing in the settlement:",
       "text": "the Realm Window overview gathers what your settlers ask for and still lack, with the names of who is waiting."
      },
      {
       "label": "Trait swap:",
       "text": "in the settler's new Traits tab, pay coins, get 3 drawn traits and pick one. Each Realm Master level gives a 10% discount, up to 50%. You can also protect traits, so the automatic cleanup never removes them."
      },
      {
       "label": "Wealth Bank:",
       "text": "with Wealth Master, keep coins in the Shop and earn interest every day: 0.5% at level 1, up to 3% at level 5. The vault holds 10 thousand coins per level."
      },
      {
       "label": "Relic Master 5:",
       "text": "wear two copies of the same trinket. The second one gives half the effect."
      },
      {
       "label": "Machines:",
       "text": "hovering a machine shows its progress, fuel, input and output without opening it. With Machine Master, it also shows how much time is left."
      },
      {
       "label": "On-screen panels:",
       "text": "story objectives and the items you track in the Compendium (now several at once) each have their own compact panel. Drag it anywhere and minimize it: only the icon stays, and one click opens it again. The game remembers where you left it."
      },
      {
       "label": "Boss records:",
       "text": "the Compendium keeps your best time against each boss, and victory sets off fireworks where you fought (can be turned off)."
      },
      {
       "label": "Item tooltip:",
       "text": "shows how many fit in a stack."
      },
      {
       "label": "Nature Master, beehives:",
       "text": "hovering a beehive shows how far its bees pollinate, with a circle on the ground."
      },
      {
       "label": "Settlers:",
       "text": "the Realm Window list has a new \"Bonus traits\" filter."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Improvements",
     "icon": "✨",
     "items": [
      {
       "label": "Realm Master 2, trinkets for the party:",
       "text": "settlers in your party get only the combat numbers of your trinkets (damage, critical, armor, speed and health). A trinket that changes resilience is left out entirely, since resilience is yours alone. Swapping trinkets many times in a row no longer weighs on the game: the party gets the change within 5 seconds."
      },
      {
       "label": "Chests:",
       "text": "the automatic icon follows what settlers and hoppers put in and take out, and you choose from how many tiles it shows (3 to 15). In the Compendium, the \"Find\" button shows the nearest chest holding the item for 10 seconds, with an arrow and the distance."
      },
      {
       "label": "Chest scrolling:",
       "text": "chests with bought slots now show the scroll bar and the type filter from the first purchase on."
      },
      {
       "label": "Craft with the whole settlement:",
       "text": "new option that lets crafting stations use every chest in the settlement, respecting private chests. The village expansion in the Shop can also be paid from your backpack and the chests."
      },
      {
       "label": "Trash Filter:",
       "text": "enchanted items stay with you even when their type is marked as trash (you can turn this off). The window shows how much you have sold since you joined, and a warning appears when the coins do not fit in your backpack."
      },
      {
       "label": "Extra recipes:",
       "text": "turn them on and off by type (traps, bombs, decorations and trinkets), and the missing bombs and decorations are here."
      },
      {
       "label": "Caverns Master:",
       "text": "Vein Miner starts with veins of 8 blocks and grows each level, up to 32 at level 5. The breaking is spread over a few moments, with no stutter. At level 3, cavelings carrying ore glow. Trinket light now grows each level and reaches full strength at level 5. The Explorer Satchel and the miner hat also give light; you can add other items in the mod options file."
      },
      {
       "label": "Marksman Master:",
       "text": "at level 3, guns deal 25% more damage (adjustable)."
      },
      {
       "label": "Vitality Master 5:",
       "text": "when you respawn, the game asks if you want to return where you fell. You have about 30 seconds to answer; with no answer, you stay where you respawned."
      },
      {
       "label": "Loot Master:",
       "text": "you can adjust the multiplier strength for each type: creatures, bosses, rocks and ores, harvest and wood."
      },
      {
       "label": "Arcane Master:",
       "text": "at level 3 you can already choose the enchantment at the Mage for full price; at 4, for half; at 5, for free. The list shows what each enchantment gives."
      },
      {
       "label": "XP from allies:",
       "text": "when a settler in your adventure party or a Necromancy minion lands the final hit, the kill XP goes to you."
      },
      {
       "label": "Damage numbers:",
       "text": "normal hits are white and critical hits are red, popping and shaking on screen (the animation can be turned off)."
      },
      {
       "label": "Machine Master:",
       "text": "fuel lasts longer in every machine that burns something. Outside a settlement, the highest level among players near the machine counts. Each machine can go back to the normal game speed in the options."
      },
      {
       "label": "Ranch Master:",
       "text": "at level 4, your pet fetches items from the ground for you; at level 5, you can ride the thrumbo."
      },
      {
       "label": "Nature Master:",
       "text": "hovering saplings and fruit trees also shows how long is left."
      },
      {
       "label": "Realm Master 1:",
       "text": "settlers gain more speed on floors and paths with each level, from 50% at level 1 to 100% at level 5."
      },
      {
       "label": "Realm Master 3:",
       "text": "shops hold 1.5 times the stock at level 3, 2 times at level 4 and 3 times at level 5. What was already restocked stays on sale, even after leaving the world or losing the bonus."
      },
      {
       "label": "Combat settlers:",
       "text": "settlers with a combat trait already pick the weapon and armor of their class without you setting it. Your choice in the Realm Window still comes first."
      },
      {
       "label": "Traits:",
       "text": "combat and work traits got a purple \"Bonus\" rank. A newly hired settler already arrives prioritizing the job that fits their trait; after that, priorities are yours."
      },
      {
       "label": "Production tab:",
       "text": "now shows how much of each item your settlers make and use per minute (harvest, fishing, crafting and meals) and how long the stored food will last."
      },
      {
       "label": "Lighter:",
       "text": "the Realm Master floor bonus, Nature Master pollination, trinket light with several players on screen, settlers at the Realm Master apex and damage-over-time numbers cost the game less."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Weapons with different upgrades in one stack:",
       "text": "two weapons or armor pieces with the same enchantment and a different upgrade level could become a single stack. Now each upgrade level stays separate."
      },
      {
       "label": "Other players' settlements:",
       "text": "Vein Miner, Explosive Miner and the Ranch Master ride no longer break blocks or ride animals in another player's private settlement."
      },
      {
       "label": "Respawn where you fell:",
       "text": "if the place where you died no longer exists (a closed incursion, for example), you respawn at the usual spot. When you return where you fell, you take no damage for 3 seconds. On a server with a class level cap below 5, the last level of Vitality Master already gives full health and respawn where you fell."
      },
      {
       "label": "Food far from you:",
       "text": "food in a faraway chest (one that was not loaded for a while) now loses one unit for each time it spoiled in that time, not just one."
      },
      {
       "label": "Incinerator:",
       "text": "with Machine Master, the incinerator always burns the stack it started burning, never a stack from another slot."
      },
      {
       "label": "Compendium chest search:",
       "text": "counting nearby chests no longer leaves out chests to the south, is lighter and starts with the closest chests."
      },
      {
       "label": "Boss credit:",
       "text": "the chat message starts with whoever hit the most. The final blow only counts the health the boss had left, and damage on the body parts of long bosses counts for the boss."
      },
      {
       "label": "Settler traits:",
       "text": "turning on \"traits match the profession\" now applies right away to every settler you already have."
      },
      {
       "label": "Furnace without fuel:",
       "text": "with Machine Master, the furnace worked for free even with no fuel. It now needs wood, which still lasts longer."
      },
      {
       "label": "Equal items that did not stack:",
       "text": "an item already multiplied by Loot Master could refuse to stack with the others. No more."
      },
      {
       "label": "Settings lost when closing the world:",
       "text": "the equipment mode of the whole settlement, the \"Always allow\" of gear requests and the extra Waystone slots could be lost on exit. They are now kept."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "5.4",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 25,
  "pt": {
   "title": "🧭 Atualização 5.4 - RPG Skills 🧭",
   "intro": "Marcadores na tela, montar os animais da fazenda, escolher o encantamento no Mago, chefes que dividem o XP pelo dano e várias classes com recursos novos. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Marcadores com nome:",
       "text": "no mapa (M), cada marcador mostra embaixo do ícone o nome que você deu e a distância em blocos, sem precisar passar o mouse."
      },
      {
       "label": "Quadro de marcadores:",
       "text": "no mapa (M) há um botão novo, Marcadores, com a lista dos seus marcadores do mais perto ao mais longe. Em cada um dá para trocar o nome e o ícone, excluir (com confirmação) e esconder da tela. Há também um botão para criar um marcador onde você está. O quadro abre abaixo dos botões do mapa e pode ser arrastado pelo título."
      },
      {
       "label": "Marcadores na tela:",
       "text": "todo marcador que você cria no mapa ou no minimapa aparece no mundo, com o ícone em cima, o nome embaixo e a distância embaixo do nome: sobre o lugar, ou preso na borda da tela apontando para ele. No mapa grande, o nome e a distância aparecem embaixo de cada marcador."
      },
      {
       "label": "Marcadores automáticos:",
       "text": "o mesmo quadro liga e desliga três marcadores que aparecem sozinhos: o baú mais perto com um material que falta para o item acompanhado no Compêndio, os monstros por perto que já passaram da metade das vitórias para liberar um lacaio da Necromancia e o último Altar da Legião que você usou. O marcador do altar aparece também no mapa e no quadro, com um botão para esquecê-lo, e some sozinho quando o altar é recolhido."
      },
      {
       "label": "Mandar a mochila aos baús:",
       "text": "a tecla de mandar os itens aos baús funciona também com um baú ou uma estação aberta e manda para todos os baús por perto, como com a mochila aberta. Enquanto você não tem um assentamento, os itens só vão para baús colocados por jogadores, e nunca para os baús das construções do mundo."
      },
      {
       "label": "Busca no Reino:",
       "text": "a lista de colonos ganhou um campo de busca (nome, profissão ou personalidade, sem se preocupar com acentos) e botões à vista para mostrar todos, só quem tem aviso, só os infelizes ou uma profissão por vez, com a contagem de colonos e avisos em cima. A janela abre de novo na mesma seção, com o mesmo filtro e a mesma ordem."
      },
      {
       "label": "Compêndio mais fácil de usar:",
       "text": "o botão \"?\" ao lado da busca mostra como buscar, e cada exemplo é um botão que já começa a busca para você (feito com um ingrediente, feito numa estação, solto por uma criatura, encontrado num bioma, números do item). Essa ajuda também aparece quando nada está aberto. Nas fichas, novos atalhos levam para a lista de tudo que usa o item, tudo que se faz numa estação e tudo de um bioma. O Compêndio abre de novo na seção, no filtro e na página em que você parou."
      },
      {
       "label": "Aba Produção no Reino:",
       "text": "a janela de gestão do assentamento ganhou a aba Produção. Enquanto ela está aberta, os baús do assentamento são contados uma vez por minuto e a aba mostra o que está entrando e saindo, com a média dos últimos 10 minutos e o último minuto de cada item."
      },
      {
       "label": "Crédito no chefe:",
       "text": "o XP de um chefe é dividido pelo dano que cada jogador causou, e quem ajudou leva pelo menos 10%. Ao vencer, o chat mostra quem participou, com a parte de cada um e o tempo da luta."
      },
      {
       "label": "Mestre da Vitalidade ao renascer:",
       "text": "você volta com 50% da vida mais 10% por nível da classe (vida cheia no nível 5). No nível 5 você também renasce onde caiu."
      },
      {
       "label": "Mestre da Natureza:",
       "text": "as colmeias com abelhas fertilizam as plantações em volta a cada 10 segundos, e o alcance cresce 1 bloco por nível da classe. Passar o mouse numa plantação mostra quanto falta para ela ficar pronta, já com o bônus da classe."
      },
      {
       "label": "Mestre Arcano nível 5:",
       "text": "no Mago, o botão de encantar abre a lista dos encantamentos possíveis para o item, e você escolhe qual quer, de graça. O botão \"Surpresa\" mantém o sorteio normal do Mago."
      },
      {
       "label": "Mestre do Rancho, montaria:",
       "text": "clique com o botão direito numa vaca, touro, porco, javali, galinha, galo, ovelha ou carneiro adulto (sem corda) para montar, e de novo para descer. A velocidade cresce com o nível da classe."
      },
      {
       "label": "Mestre do Rancho nível 3:",
       "text": "seu bicho de estimação não some mais quando você morre."
      },
      {
       "label": "Filtro de Lixo:",
       "text": "uma janela com todos os itens do jogo, cada um com o ícone, o nome na cor da raridade e quanto ele rende. Dá para buscar pelo nome, ver só o lixo ou só o que você já pegou, escolher a categoria e a raridade, e marcar ou desmarcar de uma vez tudo o que está na lista. O item marcado some quando você o pega. Ela abre por uma tecla (escolha nos controles), pelo slot de lixo e pelo botão \"Marcar como lixo\" na ficha do item no Compêndio. Quem já usava o filtro de lixo do Safe Haven QOL tem a lista trazida sozinha na primeira vez."
      },
      {
       "label": "Slot de lixo:",
       "text": "ao lado da lixeira do inventário há um slot com a mesma lixeira e uma moeda. Solte um item nele e ele vai para o Filtro de Lixo e é vendido na hora. Com a mão vazia, o slot abre a janela do filtro. Itens de missão e itens únicos nunca vão para o lixo. Se as moedas não couberem na mochila, nada some: o item fica com você."
      },
      {
       "label": "Lixo vira ouro com o Mestre do Loot:",
       "text": "o lixo vale 20% do preço de venda por nível da classe (o preço cheio no nível 5). Os itens que não se vendem ganham um valor pela raridade. Sem a classe, o lixo só some. O valor por nível e o de cada raridade podem ser mudados nas opções do mod."
      },
      {
       "label": "Cor do dano por elemento:",
       "text": "os números do dano contínuo das classes ganham a cor do elemento: sangramento vermelho, fogo laranja, veneno verde, gelo azul-claro e sombra roxa."
      },
      {
       "label": "Tudo nas opções:",
       "text": "cada recurso novo pode ser desligado nas opções do mod. Com o Safe Haven QOL instalado, os recursos iguais dele ficam desligados enquanto os do RPG Skills estiverem ligados, para nada contar duas vezes. Isso vale também para a informação ao passar o mouse, as cores do dano, a busca de itens nos baús, o painel de produção, o fabricar com os baús do assentamento, o ícone automático do baú e o filtro de lixo."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Erro ao levar dano de terrenos de outros mods:",
       "text": "pisar em grama, chão ou outros terrenos de alguns mods que causam dano podia fechar o jogo com um erro. Agora o dano funciona normalmente."
      },
      {
       "label": "Ritual da Legião interrompido:",
       "text": "jogando sozinho (ou hospedando a partida), o ritual no Altar da Legião sempre terminava com \"O ritual foi interrompido\" e o lacaio não vinha. Agora ele termina, consome os itens e entrega o lacaio, que é guardado na hora."
      },
      {
       "label": "Dormir passa o dia:",
       "text": "dormir entre 20h e meia-noite agora acorda você às 8h do dia seguinte, com o dia contado. Antes você acordava às 7h ainda no mesmo dia."
      },
      {
       "label": "Compêndio mais leve:",
       "text": "abrir o Compêndio pela primeira vez não dá mais pequenos travamentos."
      },
      {
       "label": "Suas escolhas no servidor:",
       "text": "num servidor, esconder um marcador, acompanhar um item no Compêndio ou marcar lixo não troca mais as opções do servidor pelas suas, e a sua lista de lixo, os marcadores escondidos e a vista do Compêndio e do Reino continuam sendo os seus."
      },
      {
       "label": "Partes que não sumiam:",
       "text": "em algumas janelas e no painel dos lacaios, textos, botões e ícones que deviam sumir continuavam na tela por cima de outros. Agora eles somem quando devem."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🧭 Update 5.4 - RPG Skills 🧭",
   "intro": "Markers on screen, riding farm animals, choosing the enchantment at the Mage, bosses that split XP by damage and new features for several classes. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "Named markers:",
       "text": "on the map (M), each marker shows the name you gave it and the distance in tiles under its icon, no hovering needed."
      },
      {
       "label": "Markers panel:",
       "text": "the map (M) has a new Markers button, with your markers listed from closest to farthest. For each one you can change the name and icon, delete it (with a confirmation) and hide it from the screen. There is also a button to create a marker where you stand. The panel opens below the map buttons and can be dragged by its title."
      },
      {
       "label": "Markers on screen:",
       "text": "every marker you create on the map or the minimap shows in the world, with the icon on top, the name below it and the distance below the name: over the spot, or stuck to the screen edge pointing at it. On the big map, the name and distance show below each marker."
      },
      {
       "label": "Automatic markers:",
       "text": "the same panel turns on and off three markers that appear by themselves: the closest chest with a material missing for the item tracked in the Compendium, nearby monsters past half the wins needed to unlock a Necromancy minion, and the last Legion Altar you used. The altar marker also shows on the map and in the panel, with a button to forget it, and goes away by itself when the altar is picked up."
      },
      {
       "label": "Sending your bag to chests:",
       "text": "the key that sends your items to chests also works with a chest or a station open and sends to every chest nearby, like with the inventory open. While you have no settlement, items only go to chests placed by players, never to the chests of world structures."
      },
      {
       "label": "Search in the Kingdom:",
       "text": "the settler list got a search box (name, job or trait, accents don't matter) and buttons in plain sight to show everyone, only those with warnings, only the unhappy ones or one job at a time, with the settler and warning count on top. The window opens again on the same section, with the same filter and order."
      },
      {
       "label": "Easier Compendium:",
       "text": "the \"?\" button next to the search shows how to search, and each example is a button that starts the search for you (made with an ingredient, made at a station, dropped by a creature, found in a biome, item numbers). This help also shows when nothing is open. On the pages, new shortcuts list everything that uses the item, everything made at a station and everything from a biome. The Compendium opens again on the section, filter and page where you left it."
      },
      {
       "label": "Production tab in the Kingdom:",
       "text": "the settlement management window got a Production tab. While it is open, the settlement's chests are counted once a minute and the tab shows what is coming in and going out, with the average of the last 10 minutes and the last minute for each item."
      },
      {
       "label": "Boss credit:",
       "text": "a boss's XP is split by the damage each player dealt, and anyone who helped gets at least 10%. On victory, the chat shows who took part, with each share and the fight time."
      },
      {
       "label": "Vitality Master on respawn:",
       "text": "you come back with 50% health plus 10% per class level (full health at level 5). At level 5 you also respawn where you fell."
      },
      {
       "label": "Nature Master:",
       "text": "beehives with bees fertilize the crops around them every 10 seconds, and the range grows 1 tile per class level. Hovering a crop shows how long until it is ready, with the class bonus included."
      },
      {
       "label": "Arcane Master level 5:",
       "text": "at the Mage, the enchant button opens the list of enchantments possible for the item, and you pick the one you want, for free. The \"Surprise me\" button keeps the Mage's normal roll."
      },
      {
       "label": "Ranch Master, riding:",
       "text": "right-click an adult cow, bull, pig, boar, chicken, rooster, sheep or ram (not on a rope) to ride it, and again to get off. The speed grows with the class level."
      },
      {
       "label": "Ranch Master level 3:",
       "text": "your pet no longer disappears when you die."
      },
      {
       "label": "Trash Filter:",
       "text": "a window with every item in the game, each with its icon, its name in the rarity color and how much it is worth. You can search by name, show only the trash or only what you have already found, pick the category and rarity, and mark or unmark everything on the list at once. A marked item vanishes when you pick it up. It opens with a key (set it in the controls), from the trash slot and from the \"Mark as trash\" button on the item page in the Compendium. If you already used the Safe Haven QOL trash filter, your list is brought over on its own the first time."
      },
      {
       "label": "Trash slot:",
       "text": "next to the inventory trash can there is a slot with the same trash can and a coin. Drop an item on it and it goes to the Trash Filter and is sold right away. With an empty hand, the slot opens the filter window. Quest items and unique items never go to the trash. If the coins don't fit in your bag, nothing is lost: the item stays with you."
      },
      {
       "label": "Trash turns into gold with the Loot Master:",
       "text": "trash is worth 20% of its selling price per class level (the full price at level 5). Items that can't be sold get a value by rarity. Without the class, trash just vanishes. The value per level and the value of each rarity can be changed in the mod options."
      },
      {
       "label": "Damage color by element:",
       "text": "the damage-over-time numbers from classes take the element's color: bleeding red, fire orange, poison green, ice light blue and shadow purple."
      },
      {
       "label": "Everything in the options:",
       "text": "each new feature can be turned off in the mod options. With Safe Haven QOL installed, its matching features stay off while the RPG Skills ones are on, so nothing counts twice. This also covers the hover info, the damage colors, finding items in chests, the production panel, crafting from the settlement chests, the automatic chest icon and the trash filter."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Crash when hurt by terrain from other mods:",
       "text": "stepping on grass, floors or other damaging terrain from some mods could close the game with an error. Damage from them now works normally."
      },
      {
       "label": "Legion ritual interrupted:",
       "text": "when playing alone (or hosting the game), the ritual at the Legion Altar always ended with \"The ritual was interrupted\" and no minion came. Now it finishes, uses up the items and gives you the minion, which is saved right away."
      },
      {
       "label": "Sleeping passes the day:",
       "text": "sleeping between 8 PM and midnight now wakes you at 8 AM on the next day, with the day counted. Before, you woke at 7 AM still on the same day."
      },
      {
       "label": "Lighter Compendium:",
       "text": "opening the Compendium for the first time no longer causes small stutters."
      },
      {
       "label": "Your choices on a server:",
       "text": "on a server, hiding a marker, tracking an item in the Compendium or marking trash no longer swaps the server options for yours, and your trash list, hidden markers and Compendium and Kingdom views stay your own."
      },
      {
       "label": "Parts that didn't go away:",
       "text": "in some windows and in the minion panel, texts, buttons and icons that should go away stayed on screen on top of others. Now they go away when they should."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "5.3",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 6,
  "pt": {
   "title": "🤝 Atualização 5.3 - RPG Skills 🤝",
   "intro": "A nova classe Mestre das Legiões, lacaios da Necromancia que viraram fantasmas e a tecla de organizar arrumando mochila e baú de uma vez. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Nova classe Mestre das Legiões:",
       "text": "os lacaios de invocação do jogo (das armas, de outros itens e dos conjuntos de armadura, 41 no total) viram uma Legião permanente. Eles lutam ao seu lado, sobem até o nível 100, ganham Maestria e voltam sozinhos depois de cair. A classe dá 2 vagas por nível (até 10) e cada tipo pode ter até 5 cópias."
      },
      {
       "label": "Altar da Legião:",
       "text": "um altar novo, feito na Mesa de Trabalho (30 Pedra, 10 Madeira e 5 Lingote de Ouro), que guarda itens como um baú. Ponha nele o item que invoca o lacaio e os materiais dele, leve o altar ao bioma de origem e aperte E: o ritual dura uns 3 segundos e o lacaio surge já lutando. Os itens só somem no fim; se o ritual for interrompido, nada se perde. Quando falta algo, o aviso em cima do altar mostra o quê."
      },
      {
       "label": "Aba Legião no painel:",
       "text": "lista todos os lacaios por família, com o que cada um pede e o bioma, e deixa marcar o alvo do ritual. Seus lacaios aparecem com nível e XP, e você pode chamar, guardar, dispensar e dar Maestria. Necromancia e Legião ganharam uma troca rápida no topo das duas abas, e há uma tecla própria (sem tecla padrão) em Controles."
      },
      {
       "label": "Nível máximo 175:",
       "text": "com a classe nova, o nível máximo sobe para 175. Quem tinha o teto automático antigo nas opções sobe junto."
      },
      {
       "label": "Lacaios fantasmas:",
       "text": "os lacaios da Necromancia agora são espíritos de verdade: ficam translúcidos e atravessam paredes, portas e objetos para seguir você, sem ficar presos atrás de nada. Quem preferir os lacaios sólidos de antes pode desligar nas opções do mod."
      },
      {
       "label": "Organizar mochila e baú juntos:",
       "text": "com um baú aberto, a tecla de organizar arruma o baú e também a sua mochila, como faz quando não há baú aberto. Dá para voltar ao jeito antigo nas opções do mod."
      }
     ],
     "cat": "novo"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🤝 Update 5.3 - RPG Skills 🤝",
   "intro": "The new Legion Master class, Necromancy minions that became ghosts and the sort key tidying your backpack and chest at once. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "New Legion Master class:",
       "text": "the game's summon minions (from weapons, other items and armor sets, 41 in total) become a permanent Legion. They fight by your side, level up to 100, earn Mastery and come back on their own after falling. The class gives 2 slots per level (up to 10) and each kind can have up to 5 copies."
      },
      {
       "label": "Legion Altar:",
       "text": "a new altar, made at the Workstation (30 Stone, 10 Wood and 5 Gold Bar), that stores items like a chest. Put the summoning item and its materials in it, take the altar to the minion's home biome and press E: the ritual takes about 3 seconds and the minion appears already fighting. Items are only used at the end; if the ritual is interrupted, nothing is lost. When something is missing, the tip above the altar tells you what."
      },
      {
       "label": "Legion tab in the panel:",
       "text": "lists every minion by family, with what each one needs and its biome, and lets you mark the ritual target. Your minions show their level and XP, and you can call, store, dismiss and give Mastery. Necromancy and Legion got a quick switch at the top of both tabs, and there is a key of its own (unbound by default) in Controls."
      },
      {
       "label": "Max level 175:",
       "text": "with the new class, the max level goes up to 175. If your options had the old automatic cap, it goes up too."
      },
      {
       "label": "Ghost minions:",
       "text": "Necromancy minions are now real spirits: they are see-through and pass through walls, doors and objects to follow you, never getting stuck behind anything. If you prefer the old solid minions, turn it off in the mod options."
      },
      {
       "label": "Sort backpack and chest together:",
       "text": "with a chest open, the sort key tidies the chest and your backpack too, like it does with no chest open. You can switch back to the old way in the mod options."
      }
     ],
     "cat": "novo"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "5.2",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 22,
  "pt": {
   "title": "🤝 Atualização 5.2 - RPG Skills 🤝",
   "intro": "O novo Compêndio, cerca de 100 receitas novas sem nenhuma repetida e compatibilidade com a nova versão do Safe Haven QOL. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Compêndio:",
       "text": "nova aba no painel do RPG Skills com tudo do jogo num lugar só: itens, receitas, criaturas e biomas. Ele sabe o que você tem: as receitas ficam verdes quando dá para fazer, amarelas quando falta pouco, e mostram quantas você consegue fazer com o que está na mochila e nos baús por perto. A busca entende acento e atalhos como <em>usa:ferro</em>, <em>estação:bigorna</em>, <em>bioma:neve</em> e <em>dano>50</em>. Cada item mostra como fazer, onde é usado, quem solta (com a chance), onde aparece, as classes que ajudam e a comparação com a arma na sua mão. Cada criatura mostra o saque com a chance, quantas você já derrotou e onde vive. Tem favoritos, voltar e avançar, e uma lista de compras que abre a receita até o material básico e diz exatamente o que falta."
      },
      {
       "label": "Acompanhar um item:",
       "text": "no Compêndio, marque um item para acompanhar e escolha quantos quer fazer. Um quadro pequeno no canto da tela mostra cada material com o quanto você tem e o quanto precisa, e avisa quando está tudo pronto para fabricar."
      },
      {
       "label": "Botão nas estações:",
       "text": "a janela de fabricação ganhou um botão <strong>?</strong> que abre o Compêndio já nas receitas daquela estação."
      },
      {
       "label": "Opções do Compêndio:",
       "text": "no menu do mod dá para desligar o Compêndio, as chances de saque, o quadro do item acompanhado e a contagem dos baús por perto. Quem preferir descobrir sozinho pode ligar o modo sem spoiler, que esconde criaturas ainda não derrotadas e biomas ainda não descobertos. Também dá para escolher uma tecla para abrir o Compêndio nos controles do jogo (vem sem tecla)."
      },
      {
       "label": "Receitas extras:",
       "text": "cerca de 100 receitas novas para itens que o jogo não deixa fabricar: armadilhas de todos os tipos de pedra, pinturas, acessórios (como o Cinto Brilhante e o Coração Mecânico), armas (pistola, katana, escopeta e outras), o quadro de missões, o baú de envios, o pergaminho de retorno, a corda e mais. Cada receita só entra se aquele item ainda não tiver nenhuma, então nada aparece repetido. Com o Safe Haven QOL, as armadilhas, as estátuas e as bombas ficam com a receita dele."
      },
      {
       "label": "Estátuas recolhíveis:",
       "text": "as estátuas de Hugin e do Núcleo agora podem ser quebradas com picareta e levadas para outro lugar."
      },
      {
       "label": "Seta nos lacaios:",
       "text": "no lugar da luz embaixo dos lacaios da Necromancia, agora eles têm uma setinha animada em cima da cabeça, que brilha no escuro e ilumina em volta como o fogo-fátuo. A cor diz o tipo: branca nos comuns, roxa nos elites, laranja nos chefes e verde nos servos temporários do Exército dos Mortos."
      },
      {
       "label": "Ícones novos e animados:",
       "text": "os ícones das classes, da Loja, dos filtros e dos botões do baú foram refeitos do zero, agora com volume, brilho de metal e de pedra preciosa, e ganharam vida: o coração pulsa, o fogo dança, as engrenagens giram, a bandeira tremula e faíscas acendem neles. A setinha dos lacaios também foi refeita."
      },
      {
       "label": "Opções do mod com cara nova:",
       "text": "a janela de opções aberta pelo menu inicial ficou com o mesmo visual do painel do RPG Skills: barra lateral com o ícone de cada aba, título grande da aba aberta e cada opção na sua própria linha. Ela segue o tema de interface que você escolheu no jogo."
      },
      {
       "label": "Golpe de Ouro no boneco de treino:",
       "text": "nova opção na seção Amuletos e Loot das opções do mod. Vem ligada, como sempre foi. Quem não quiser ouro sem fim batendo no boneco de treino pode desligar."
      },
      {
       "label": "Sons da Necromancia:",
       "text": "nova opção no menu do mod para desligar os sons de invocar, guardar e subir de nível dos lacaios. Vale só no seu jogo, e os efeitos visuais continuam."
      },
      {
       "label": "Pode desligar:",
       "text": "as receitas extras têm uma opção no menu do mod. Ela vale ao reiniciar o jogo e precisa estar igual no servidor e nos jogadores."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🤝",
     "items": [
      {
       "label": "Pronto para o Safe Haven QOL 5.1:",
       "text": "os dois mods continuam funcionando juntos com todas as novidades da nova versão do Safe Haven QOL."
      },
      {
       "label": "Páginas de inventário:",
       "text": "as páginas extras de inventário do Safe Haven QOL ficam desligadas pela opção que equilibra os dois mods, porque no RPG Skills o espaço extra do inventário vem da Loja. Nada do que você já guardou nelas se perde: os itens continuam lá e voltam se a opção for desligada nas configurações do RPG Skills."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Trocar de personagem não apaga mais o progresso:",
       "text": "entrar no mesmo mundo com outro personagem e depois voltar fazia o primeiro perder nível, classes, espaços de acessório e as vitórias da Necromancia. Agora cada personagem guarda o próprio progresso no mundo, e voltar com qualquer um deles traz tudo de volta."
      },
      {
       "label": "Protetor Maligno como lacaio de dia:",
       "text": "invocado durante o dia, ele fugia na hora e voltava a ser invocado sem parar. Agora ele fica com você a qualquer hora, e outros chefes não somem mais sozinhos logo depois de invocados."
      },
      {
       "label": "Lacaios da Necromancia mais silenciosos:",
       "text": "quando um lacaio ficava para trás, ele voltava para perto de você com o som de quebrar e o de invocar, e isso se repetia a cada poucos segundos. Agora ele volta em silêncio e só depois de ficar preso por mais tempo."
      },
      {
       "label": "Mestre Gourmet nas bebidas:",
       "text": "com as bebidas separadas da comida do Safe Haven QOL, o efeito das bebidas não ganhava a duração extra do Mestre Gourmet. Agora ganha, igual à comida."
      },
      {
       "label": "Mundo novo mais leve:",
       "text": "o nascimento limpo pesava mais do que devia enquanto o jogo montava o terreno em volta de onde você nasce. Agora ele só faz conta na beirada da área, e o resto do mundo passa direto. O XP ganho também atualiza a tela com menos frequência enquanto você mata ou coleta em sequência, sem mudar quanto você ganha."
      },
      {
       "label": "Fim do travamento das nuvens da névoa de guerra:",
       "text": "as nuvens da névoa, novidade do Necesse 1.4.0, eram refeitas inteiras a cada quadro e faziam a tela engasgar várias vezes por segundo, mesmo sem nenhum mod. O RPG Skills agora desliga essas nuvens; o mapa e a exploração continuam iguais. Quem quiser as nuvens de volta pode religá-las nas opções do mod, e elas voltam mais leves: só o que mudou é atualizado."
      },
      {
       "label": "Quadro de objetivos da história:",
       "text": "com o Safe Haven QOL, o quadro de objetivos volta a ser o do jogo, sem o botão e o fundo extras."
      },
      {
       "label": "Nomes que faltavam no jogo:",
       "text": "cerca de 50 nomes de itens, criaturas, efeitos e biomas que o Necesse deixa sem texto agora aparecem em português. Quando o próprio jogo trouxer a tradução, a dele passa a valer. Os efeitos do RPG Skills que apareciam sem nome também ganharam nome, em todos os idiomas do mod."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🤝 Update 5.2 - RPG Skills 🤝",
   "intro": "The new Compendium, about 100 new recipes with no duplicates and compatibility with the new version of Safe Haven QOL. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "Compendium:",
       "text": "a new tab in the RPG Skills panel with the whole game in one place: items, recipes, creatures and biomes. It knows what you have: recipes turn green when you can make them, yellow when you are close, and show how many you can make with what is in your backpack and nearby chests. Search ignores accents and understands shortcuts like <em>uses:iron</em>, <em>station:anvil</em>, <em>biome:snow</em> and <em>damage>50</em>. Each item shows how to make it, what it is used in, who drops it (with the chance), where it shows up, the classes that help and a comparison with the weapon in your hand. Each creature shows its loot with the chance, how many you have defeated and where it lives. There are favorites, back and forward, and a shopping list that breaks the recipe down to basic materials and tells you exactly what is missing."
      },
      {
       "label": "Track an item:",
       "text": "in the Compendium, mark an item to track and pick how many you want to make. A small box on the side of the screen shows each material with how much you have and how much you need, and lets you know when everything is ready to craft."
      },
      {
       "label": "Button on crafting stations:",
       "text": "the crafting window has a new <strong>?</strong> button that opens the Compendium on that station's recipes."
      },
      {
       "label": "Compendium options:",
       "text": "in the mod menu you can turn off the Compendium, the drop chances, the tracked item box and nearby chest counting. If you prefer to find things out yourself, turn on spoiler-free mode, which hides creatures you have not defeated and biomes you have not discovered yet. You can also pick a key to open the Compendium in the game controls (no key by default)."
      },
      {
       "label": "Minion arrow:",
       "text": "instead of the light under your Necromancy minions, they now have a small animated arrow above their head that glows in the dark and lights up the area like a will-o'-wisp. The color shows the type: white for common, purple for elites, orange for bosses and green for the temporary Army of the Dead servants."
      },
      {
       "label": "New animated icons:",
       "text": "the class, Shop, chest filter and chest button icons were remade from scratch, now with depth and metal and gem shine, and they come alive: the heart beats, the fire dances, the gears spin, the flag waves and sparkles light up on them. The minion arrow was remade too."
      },
      {
       "label": "Mod options with a new look:",
       "text": "the options window opened from the main menu now looks like the RPG Skills panel: a side bar with an icon for each tab, a big title for the open tab and each option on its own row. It follows the interface theme you picked in the game."
      },
      {
       "label": "Gold Strike on the training dummy:",
       "text": "new option in the Trinkets & Loot section of the mod options. On by default, as it always was. Turn it off if you do not want endless gold from hitting the training dummy."
      },
      {
       "label": "Necromancy sounds:",
       "text": "new option in the mod menu to turn off the summon, dismiss and level-up sounds of your minions. It only affects your game, and the visual effects stay."
      },
      {
       "label": "Extra recipes:",
       "text": "about 100 new recipes for items the game doesn't let you craft: traps for every stone type, paintings, trinkets (like the Shine Belt and the Clockwork Heart), weapons (handgun, katana, shotgun and more), the mission board, the shipping chest, the recall scroll, rope and more. A recipe is only added if that item has none yet, so nothing shows up twice. With Safe Haven QOL, traps, statues and bombs keep its recipes."
      },
      {
       "label": "Movable statues:",
       "text": "the Hugin and Core statues can now be broken with a pickaxe and moved elsewhere."
      },
      {
       "label": "Can be turned off:",
       "text": "the extra recipes have an option in the mod menu. It applies when you restart the game and must match on the server and the players."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Compatibility",
     "icon": "🤝",
     "items": [
      {
       "label": "Ready for Safe Haven QOL 5.1:",
       "text": "both mods keep working together with everything new in the latest Safe Haven QOL."
      },
      {
       "label": "Inventory pages:",
       "text": "Safe Haven QOL's extra inventory pages stay off through the option that balances the two mods, because in RPG Skills extra inventory space comes from the Shop. Nothing you already stored there is lost: the items stay there and come back if that option is turned off in the RPG Skills settings."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Switching characters no longer wipes progress:",
       "text": "joining the same world with another character and then coming back made the first one lose level, classes, trinket slots and Necromancy victories. Now each character keeps its own progress in the world, and coming back with any of them brings everything back."
      },
      {
       "label": "Evil's Protector minion during the day:",
       "text": "summoned in daylight, it fled right away and kept being summoned again. It now stays with you at any time, and other bosses no longer vanish on their own right after being summoned."
      },
      {
       "label": "Quieter Necromancy minions:",
       "text": "when a minion fell behind, it came back to you with the shatter and summon sounds, over and over every few seconds. Now it comes back silently, and only after being stuck for longer."
      },
      {
       "label": "Gourmet Master on drinks:",
       "text": "with Safe Haven QOL's drinks separate from food, the drink effect did not get Gourmet Master's extra duration. Now it does, just like food."
      },
      {
       "label": "Lighter new worlds:",
       "text": "the clean spawn area cost more than it should while the game built the land around where you start. Now it only does its math at the edge of the area, and the rest of the world goes straight through. Gained XP also refreshes the screen less often while you kill or gather in a row, without changing how much you get."
      },
      {
       "label": "No more fog of war cloud stutter:",
       "text": "the fog clouds, new in Necesse 1.4.0, were rebuilt from scratch every frame and made the screen stutter several times per second, even with no mods. RPG Skills now turns these clouds off; the map and exploring stay the same. If you want the clouds back you can turn them on in the mod options, and they come back lighter: only what changed is updated."
      },
      {
       "label": "Story objectives panel:",
       "text": "with Safe Haven QOL, the objectives panel is back to the game's own, without the extra button and background."
      },
      {
       "label": "Missing game names:",
       "text": "about 50 item, creature, effect and biome names that Necesse leaves without text now show up in Brazilian Portuguese. Once the game itself adds the translation, the game's text takes over. RPG Skills effects that showed up without a name now have one too, in every language the mod supports."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "5.1",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 15,
  "pt": {
   "title": "⚡ Atualização 5.1 - RPG Skills ⚡",
   "intro": "Nascimento limpo em mundos novos, Necromancia bem mais acessível e uma revisão geral de desempenho: menos travadas e menos peso no jogo, principalmente em sessões longas. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Nascimento limpo em mundos novos:",
       "text": "ao criar um mundo, a área em volta de onde você nasce vem toda no bioma em que você começou: sem pedaço de outro bioma, sem rios, lagos ou mar e sem as formações de pedra que agora aparecem na superfície. O terreno ali é o normal do bioma, com árvores e grama, e a passagem para os biomas vizinhos é feita do mesmo jeito que o jogo faz entre biomas: sem círculo nem corte reto. Rios vão afinando até sumir, a costa recua aos poucos e as pedras rareiam. O raio padrão é de 48 blocos e vai até 256 nas opções do mod, onde também dá para desligar. Vale só para mundos criados com a opção ligada: mundos que você já tem não mudam."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Necromancia",
     "icon": "💀",
     "items": [
      {
       "label": "Bem menos vitórias para invocar:",
       "text": "agora são 50 vitórias para monstros comuns (antes 300), 25 para elites (antes 150) e 5 para chefes (antes 50). Os três números podem ser mudados nas opções do mod."
      },
      {
       "label": "A caçada vira força:",
       "text": "cada 10 vitórias além do exigido fazem o lacaio nascer 1 nível acima, até o nível 30. O card do grimório mostra em que nível ele vai nascer. Um lacaio guardado que já é mais forte volta com o próprio nível."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "Ganhar XP não trava mais o jogo:",
       "text": "antes, cada bloco minerado, cada inimigo derrotado e cada tarefa de colono salvava seu progresso na hora e mandava a ficha inteira do personagem para o jogo. Na mineração em veio e com vilas cheias, isso acontecia dezenas de vezes por segundo e piorava com o tempo de jogo. Agora o progresso é salvo junto com o mundo, ao sair e em intervalos curtos, e a barra de XP é atualizada várias vezes por segundo, sem engasgar. Subir de nível continua sendo salvo e mostrado na hora. Nada do seu progresso se perde."
      },
      {
       "label": "Inventário e baús mais leves com o stack do mundo:",
       "text": "guardar, juntar e organizar armas, ferramentas, armaduras e acessórios pesa bem menos no jogo."
      },
      {
       "label": "Itens comuns empilham mais rápido:",
       "text": "comparar itens para empilhar, coletar e organizar ficou mais leve."
      },
      {
       "label": "Combates longos sem acúmulo de memória:",
       "text": "inimigos que morriam com sangramento, queimadura, veneno ou outros efeitos de dano contínuo ficavam guardados na memória. Em sessões longas isso deixava o combate cada vez mais pesado. Agora a memória é liberada assim que o efeito acaba ou o inimigo some."
      },
      {
       "label": "Abrir baús sem engasgo:",
       "text": "os ícones do filtro de categorias do baú eram redesenhados a cada baú aberto e nunca eram liberados. Agora são feitos uma vez só."
      },
      {
       "label": "Andar pelo mapa mais leve:",
       "text": "revelar o mapa em volta com os bônus de descoberta pesa menos ao andar."
      },
      {
       "label": "Cópia de segurança do inventário sem travada:",
       "text": "a cópia automática feita de tempos em tempos é gravada sem parar o jogo."
      },
      {
       "label": "Bônus de classe mais leves:",
       "text": "a checagem feita ao aplicar os bônus de classe ficou bem mais leve."
      },
      {
       "label": "Proteção contra travadas futuras:",
       "text": "se alguma parte do mod começar a pesar no jogo, ela agora deixa um aviso no registro do jogo, o que ajuda a achar e corrigir o problema rápido."
      },
      {
       "label": "Mais leve em geral:",
       "text": "a Auto Poção da Alquimia não fica procurando poção sem parar quando não dá para beber. Os avisos da vila, os textos traduzidos do jogo com o Safe Haven QOL e os ícones da loja e do baú pesam menos."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Só sons do jogo:",
       "text": "o mod não traz mais sons próprios; tudo o que você ouve é do próprio Necesse."
      },
      {
       "label": "Poder de pesca:",
       "text": "o bônus de poder de pesca não gera mais um aviso de texto faltando no registro do jogo."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "⚡ Update 5.1 - RPG Skills ⚡",
   "intro": "A clear spawn in new worlds, much more accessible Necromancy and a full performance review: fewer stutters and less load on the game, especially in long sessions. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "Clear spawn in new worlds:",
       "text": "when you create a world, the area around where you spawn is entirely the biome you started in: no patches of other biomes, no rivers, lakes or sea, and none of the rock formations that now appear on the surface. The ground there is the biome's normal terrain, with trees and grass, and the change into neighboring biomes happens the same way the game blends biomes: no circle and no straight cut. Rivers narrow until they fade out, the coast pulls back gradually and the rocks thin out. The default radius is 48 tiles and goes up to 256 in the mod options, where you can also turn it off. It only applies to worlds created with the option on: worlds you already have don't change."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Necromancy",
     "icon": "💀",
     "items": [
      {
       "label": "Far fewer victories to summon:",
       "text": "now it takes 50 victories for common monsters (was 300), 25 for elites (was 150) and 5 for bosses (was 50). All three numbers can be changed in the mod options."
      },
      {
       "label": "The hunt becomes strength:",
       "text": "every 10 victories beyond the requirement make the minion spawn 1 level higher, up to level 30. The grimoire card shows the level it will spawn at. A stored minion that is already stronger comes back at its own level."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "Gaining XP no longer freezes the game:",
       "text": "before, every mined block, every defeated enemy and every settler task saved your progress right away and sent your whole character sheet to the game. With vein mining and busy settlements, this happened dozens of times per second and got worse the longer you played. Now progress is saved with the world, when you leave and at short intervals, and the XP bar updates several times per second without stuttering. Leveling up is still saved and shown right away. None of your progress is lost."
      },
      {
       "label": "Lighter inventory and chests with the world stack:",
       "text": "storing, merging and sorting weapons, tools, armor and trinkets costs much less."
      },
      {
       "label": "Common items stack faster:",
       "text": "comparing items to stack, pick up and sort is lighter."
      },
      {
       "label": "Long fights without memory buildup:",
       "text": "enemies that died with bleeding, burning, poison or other damage-over-time effects stayed in memory. In long sessions this made combat heavier and heavier. Now that memory is freed as soon as the effect ends or the enemy is gone."
      },
      {
       "label": "Opening chests without hitches:",
       "text": "the chest category filter icons were redrawn for every chest opened and never freed. Now they are made only once."
      },
      {
       "label": "Lighter map exploring:",
       "text": "revealing the map around you with the discovery bonuses costs less while walking."
      },
      {
       "label": "Inventory backup without freezes:",
       "text": "the automatic backup made from time to time is written without stopping the game."
      },
      {
       "label": "Lighter class bonuses:",
       "text": "the check done when applying class bonuses is much lighter."
      },
      {
       "label": "Protection against future stutters:",
       "text": "if any part of the mod starts weighing on the game, it now leaves a note in the game log, which helps find and fix the problem quickly."
      },
      {
       "label": "Lighter overall:",
       "text": "Alchemy's Auto Potion no longer keeps searching for potions when it can't drink one. Settlement notices, the game's translated text with Safe Haven QOL, and the shop and chest icons cost less."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Game sounds only:",
       "text": "the mod no longer ships its own sounds; everything you hear comes from Necesse itself."
      },
      {
       "label": "Fishing power:",
       "text": "the fishing power bonus no longer writes a missing text warning to the game log."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "5.0",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 24,
  "pt": {
   "title": "🌟 Atualização 5.0 - RPG Skills 🌟",
   "intro": "Correções pedidas pelos jogadores (controle, letras e inglês), defesa contra as incursões corrompidas, novidades para os colonos, mais opções de preço na loja e mineração mais agradável de ouvir. Seu progresso continua igual: classes, nível, XP e compras ficam.",
   "sections": [
    {
     "heading": "Correções pedidas pelos jogadores",
     "icon": "🐞",
     "items": [
      {
       "label": "Controle (Steam Deck e outros):",
       "text": "depois de abrir e fechar a janela do RPG Skills, LB e RB voltam a trocar o item da barra. A navegação com o controle dentro da janela volta a funcionar. Botões do controle ligados sem querer aos atalhos do mod (abrir a janela e comprar o bônus de XP) são desligados, para ninguém comprar bônus por um botão apertado sem querer. A janela continua abrindo ao segurar LB e RB."
      },
      {
       "label": "Letras mais fáceis de ler:",
       "text": "os textos das janelas do mod perderam o contorno preto que deixava a letra parecendo em negrito e borrada. Agora seguem a mesma letra das janelas do jogo. O contorno ficou só no XP que sobe na tela, que aparece sobre o cenário."
      },
      {
       "label": "Letras no estilo Primal:",
       "text": "no estilo de interface Primal, alguns textos do mod ficavam berrantes ou quase invisíveis. As barras de progresso agora têm letra branca e limpa, como as barras do jogo. As letras dos traços dos colonos usam as cores do estilo escolhido. Os textos de dica ficaram mais fortes. No estilo Ghost nada muda."
      },
      {
       "label": "Traços dos colonos:",
       "text": "o mod não conseguia ler os traços dos colonos no jogo. Por isso a troca automática de traços do Mestre dos Reinos (o traço que não combina com a profissão e os traços ruins) não acontecia. Agora funciona."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "o bônus de velocidade dos colonos nos pisos e os bônus dos seus acessórios no colono do grupo de aventura sumiam logo depois de aplicados. Agora ficam."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "a troca automática de traços respeita as combinações que o jogo proíbe (por exemplo, Insone com Tirador de Sonecas)."
      },
      {
       "label": "Mestre da Necromancia:",
       "text": "o lacaio de ritual perdia a velocidade do nível pouco depois de ser chamado. Agora mantém."
      },
      {
       "label": "Mod em inglês:",
       "text": "em alguns jogos, com certos mods juntos, o RPG Skills não achava os próprios textos e mostrava tudo em português. Agora ele sempre lê os próprios textos. E, se um texto faltar, aparece em inglês, não em português."
      },
      {
       "label": "Progresso entre mundos:",
       "text": "ao entrar num mundo novo depois de jogar em outro com o mesmo personagem, o progresso do mundo anterior podia vir junto. Agora cada mundo começa do zero, como deve ser."
      },
      {
       "label": "Nível guardado ao mudar as opções:",
       "text": "baixar o nível máximo ou os pontos por classe nas opções cortava seu nível e seus pontos para sempre. Agora o mod só limita enquanto a opção estiver baixa. Ao subir de novo, tudo volta."
      },
      {
       "label": "Compras do mundo em multijogador:",
       "text": "quem hospedava o mundo podia perder um nível de baú, alcance ou stack do mundo quando dois jogadores compravam quase juntos. Corrigido."
      },
      {
       "label": "Janela do RPG Skills:",
       "text": "depois de trocar o idioma, o nível e o título da aba trocam junto. O botão de reiniciar sai de \"Confirmar\" depois de alguns segundos, como deveria."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Resistência à corrupção:",
       "text": "o Mestre Resiliente (até 40%) e o Mestre das Cavernas (até 20%) resistem aos modificadores das incursões. Os Orbes de Sucção drenam menos vida. As Ilusões do Vazio demoram mais para inverter seus movimentos. As duas classes juntas chegam a 50%."
      },
      {
       "label": "Mestre da Vitalidade e Essência da Morte:",
       "text": "com o amuleto Essência da Morte, o glifo deixa de curar. Agora, cada essência gasta num glifo cura 1,5% da sua vida máxima por ponto de Vitalidade (7,5% no nível 5)."
      },
      {
       "label": "Boneco de Treino:",
       "text": "com o Mestre dos Reinos, o colono de combate que treina no boneco ganha +10% de dano por 5 minutos. O bônus se renova enquanto ele treina."
      },
      {
       "label": "Artesão Mestre:",
       "text": "o colono com esse traço fabrica o próprio equipamento 25% mais rápido."
      },
      {
       "label": "Mestre dos Lanches e Mestre Gourmet:",
       "text": "com o Mestre Gourmet no líder do assentamento, o colono que recebe um lanche ganha o efeito da comida, como se a tivesse comido."
      },
      {
       "label": "Poção do Amor e Mestre da Alquimia:",
       "text": "o efeito da Poção do Amor que você joga dura mais, pelo seu nível de Alquimia."
      },
      {
       "label": "Recrutas de missão:",
       "text": "com o Mestre dos Reinos, o aldeão recrutado por missão de vila chega com 1 traço que combina com a profissão dele. Ele troca um traço que não combina, ou um neutro. Se já tiver um que combina, nada muda."
      },
      {
       "label": "Móveis quebrados:",
       "text": "na janela Reino, a aba Casa avisa quando o colono Desajeitado tem móveis quebrados no quarto. Interaja com o móvel para consertar."
      },
      {
       "label": "Mais opções na loja:",
       "text": "nas configurações do mod (seção Economia) agora dá para ajustar os preços e o limite de quatro compras que antes eram fixos:",
       "sub": [
        "Stack do mundo: preço em moedas e barras de ouro, e o nível máximo.",
        "Expansão da vila: porcentagem do preço em moedas e em materiais, e o nível máximo.",
        "Minerador Explosivo: preço em moedas e porcentagem dos materiais.",
        "Bônus de XP: preço base, aumento por nível e preço máximo."
       ],
       "after": "Os valores padrão são os preços de hoje: nada muda se você não mexer. Preço 0 deixa a compra de graça. Baixar um limite não tira nada do que já foi comprado: só para de vender acima dele, e subir de novo devolve tudo. Num servidor, valem as opções do servidor. A expansão da vila agora também respeita a opção que exige administrador para as compras do mundo."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "Mineração em veio mais tranquila:",
       "text": "quebrar muitos blocos de uma vez não estoura mais dezenas de sons juntos. Cada material toca o próprio som e o resto fica em silêncio por um instante."
      },
      {
       "label": "Ícones redesenhados:",
       "text": "Mestre da Redução, Mestre das Armadilhas, Mestre Invocador, o filtro de materiais do baú e os Espaços da Pedra de Casa na loja ganharam desenhos novos, mais fáceis de reconhecer."
      },
      {
       "label": "Mais leve:",
       "text": "a barra de XP, os atalhos do controle, os textos traduzidos e a mensagem de boas-vindas pesam menos a cada quadro. Abrir muitos baús não acumula mais memória. Sair de um mundo libera o que ficava preso dele."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 5.0 - RPG Skills 🌟",
   "intro": "Fixes requested by players (controller, text and English), defense against corrupted incursions, new settler features, more shop price options and vein mining that sounds better. Your progress stays the same: classes, level, XP and purchases are kept.",
   "sections": [
    {
     "heading": "Fixes requested by players",
     "icon": "🐞",
     "items": [
      {
       "label": "Controller (Steam Deck and others):",
       "text": "after opening and closing the RPG Skills window, LB and RB cycle the hotbar again. Controller navigation inside the window works again. Controller buttons accidentally bound to the mod shortcuts (open the window and buy the XP bonus) are cleared, so nobody buys a bonus with a stray button press. The window still opens by holding LB and RB."
      },
      {
       "label": "Easier to read text:",
       "text": "the text in the mod windows lost the black outline that made it look bold and blurry. It now uses the same font as the game windows. The outline stays only on the XP that pops up on screen, which is drawn over the world."
      },
      {
       "label": "Text in the Primal style:",
       "text": "in the Primal interface style, some mod text was glaring or nearly invisible. Progress bars now use clean white text, like the game's own bars. Settler trait letters use the colors of the chosen style. Hint text is stronger. Nothing changes in the Ghost style."
      },
      {
       "label": "Settler traits:",
       "text": "the mod couldn't read settler traits in the game. Because of that, the Realm Master's automatic trait swap (traits that don't fit the job and bad traits) never happened. It works now."
      },
      {
       "label": "Realm Master:",
       "text": "the settlers' floor speed bonus and your trinket bonuses on the adventure party settler disappeared right after being applied. They stay now."
      },
      {
       "label": "Realm Master:",
       "text": "the automatic trait swap respects the combinations the game forbids (for example, Insomniac with Napper)."
      },
      {
       "label": "Necromancy Master:",
       "text": "ritual minions lost their level speed shortly after being summoned. They keep it now."
      },
      {
       "label": "Mod in English:",
       "text": "in some games, with certain mods together, RPG Skills couldn't find its own text and showed everything in Portuguese. It now always reads its own text. And if a line is missing, it shows in English, not Portuguese."
      },
      {
       "label": "Progress between worlds:",
       "text": "when joining a new world after playing another one with the same character, the previous world's progress could come along. Each world now starts from zero, as it should."
      },
      {
       "label": "Level kept when changing options:",
       "text": "lowering the max level or the points per class in the options cut your level and points for good. Now the mod only limits them while the option is low. Raise it again and everything comes back."
      },
      {
       "label": "World purchases in multiplayer:",
       "text": "the host could lose a level of chest slots, crafting range or world stack when two players bought at almost the same time. Fixed."
      },
      {
       "label": "RPG Skills window:",
       "text": "after changing the language, the level and the tab title change too. The reset button leaves \"Confirm\" after a few seconds, as it should."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "Corruption resistance:",
       "text": "the Resilience Master (up to 40%) and the Cavern Master (up to 20%) resist incursion modifiers. Siphon Orbs drain less health. Void Delusions take longer to invert your movements. Both classes together reach 50%."
      },
      {
       "label": "Vitality Master and Essence of Death:",
       "text": "with the Essence of Death trinket, glyphs no longer heal. Now each essence spent on a glyph heals 1.5% of your max health per Vitality point (7.5% at level 5)."
      },
      {
       "label": "Training Dummy:",
       "text": "with the Realm Master, a combat settler practicing on the dummy gets +10% damage for 5 minutes. The bonus renews while they keep training."
      },
      {
       "label": "Master Crafter:",
       "text": "a settler with this trait crafts their own gear 25% faster."
      },
      {
       "label": "Snack Master and Gourmet Master:",
       "text": "with the Gourmet Master on the settlement leader, a settler who gets a snack also gets the food effect, as if they had eaten it."
      },
      {
       "label": "Love Potion and Alchemy Master:",
       "text": "the effect of a Love Potion you throw lasts longer, based on your Alchemy level."
      },
      {
       "label": "Quest recruits:",
       "text": "with the Realm Master, a villager recruited through a village quest arrives with 1 trait that fits their job. It replaces a trait that doesn't fit, or a neutral one. If they already have one that fits, nothing changes."
      },
      {
       "label": "Broken furniture:",
       "text": "in the Kingdom window, the Home tab warns when a Clumsy settler has broken furniture in their room. Interact with it to repair."
      },
      {
       "label": "More shop options:",
       "text": "in the mod settings (Economy section) you can now adjust the prices and the limit of four purchases that used to be fixed:",
       "sub": [
        "World stack: price in coins and gold bars, and the max level.",
        "Settlement expansion: coin and material price percentages, and the max level.",
        "Explosive Miner: coin price and material percentage.",
        "XP bonus: base price, increase per level and max price."
       ],
       "after": "The default values are today's prices: nothing changes unless you change them. A price of 0 makes the purchase free. Lowering a limit never takes away what was already bought: it only stops selling above it, and raising it again gives everything back. On a server, the server's options apply. Settlement expansion now also respects the option that requires an administrator for world purchases."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "Calmer vein mining:",
       "text": "breaking many blocks at once no longer blasts dozens of sounds together. Each material plays its own sound and the rest stays quiet for a moment."
      },
      {
       "label": "Redrawn icons:",
       "text": "Reduction Master, Trap Master, Summon Master, the chest materials filter and the shop's Homestone spaces got new drawings that are easier to recognize."
      },
      {
       "label": "Lighter:",
       "text": "the XP bar, controller shortcuts, translated text and the welcome message cost less every frame. Opening many chests no longer piles up memory. Leaving a world frees what was still held from it."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.9",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 23,
  "pt": {
   "title": "🌟 Atualização 4.9 - RPG Skills 🌟",
   "intro": "Classes, Reino e recompensas ligados ao conteúdo novo do Necesse 1.4.0, mais ajustes e correções. Também funciona com a correção do jogo lançada em 3 de dezembro. Cada novidade pode ser desligada nas configurações do mod.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Armas novas nas classes:",
       "text": "com Canhão Criogênico ou Tempestade Criogênica na mão, o efeito do Mestre Congelante dura 50% a mais. Com Lâmina Venenosa ou Disparador Venenoso, o mesmo vale para o Mestre Venenoso. Com Lamento do Ceifador ou Cajado do Esqueleto Ancestral, o Mestre Invocador chama 1 lacaio a mais."
      },
      {
       "label": "Acessórios de defesa:",
       "text": "cada leque (Devoto de Zephyr, Seguidor do Vento Espinhoso, Admirador de Aegis) e o Bracelete do Santuário equipado dá +10% de espinhos ao Mestre da Defesa e +10% de ganho de resiliência ao Mestre Resiliente, até +30%."
      },
      {
       "label": "Incursões com modificadores:",
       "text": "cada modificador ativo na incursão rende +5% de XP por abate, até +40%."
      },
      {
       "label": "Nova classe: Mestre Corrompido.",
       "text": "Ela não usa os pontos do seu nível: sobe 1 nível na primeira vitória sobre cada um dos 5 chefes corrompidos (na luta do Sábio e Grit, cada um conta, então ela vale 2 níveis). Cada nível dá +5% de todo o XP do mod, e o nível 5 chega a +30%. Os níveis ficam para sempre, mesmo depois de redistribuir os pontos."
      },
      {
       "label": "Mestre da Riqueza:",
       "text": "cada missão de vila concluída dá moedas extras, mais a cada nível."
      },
      {
       "label": "Mestre das Relíquias:",
       "text": "ao concluir uma incursão, chance de ganhar um Pergaminho de Encantamento Único, maior a cada nível."
      },
      {
       "label": "Minerador Explosivo:",
       "text": "na superfície, a explosão numa rocha quebra a formação de rocha inteira de uma vez."
      },
      {
       "label": "Mestre do Rancho:",
       "text": "um colono com o traço Amante dos Animais no assentamento deixa a domesticação 25% mais rápida."
      },
      {
       "label": "Mestre Gourmet:",
       "text": "a comida que os colonos comem também dura mais, pelo nível do líder do assentamento."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "no nível 4, o lazer dos colonos rende 50% a mais de XP. Casais que dividem o quarto ganham mais 50%."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "Pergaminho de Personalidade:",
       "text": "na ficha do colono, a janela Reino sugere qual traço o pergaminho deveria trocar."
      },
      {
       "label": "Casais no Reino:",
       "text": "a Visão geral mostra os casais do assentamento e avisa quando um casal dorme separado."
      },
      {
       "label": "Ataques ao assentamento:",
       "text": "a Visão geral diz se os ataques já estão liberados, ainda travados ou desligados."
      },
      {
       "label": "Traços com o mesmo nome:",
       "text": "em português, o jogo chama dois traços de \"Aventureiro\". Na janela Reino, o traço de combate aparece como \"Aventureiro (combate)\"."
      },
      {
       "label": "Artesão Mestre:",
       "text": "nas prioridades de trabalho, o trabalho de fabricar fica em destaque para quem tem esse traço."
      },
      {
       "label": "Ícones novos:",
       "text": "todos os ícones do RPG Skills foram redesenhados à mão: classes, loja, filtros do baú e botões."
      },
      {
       "label": "Mod mais enxuto:",
       "text": "saíram partes antigas que não eram mais usadas. Seu progresso continua igual."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Parceiro de vida no grupo de aventura:",
       "text": "o bônus de XP de combate e a regeneração leve, quando seu parceiro de vida está no seu grupo, voltaram a funcionar no Necesse 1.4.0."
      },
      {
       "label": "Janela Reino:",
       "text": "se a expulsão de um colono não acontecer, ele volta para a lista em poucos segundos, sem precisar fechar a janela."
      },
      {
       "label": "Janela Reino:",
       "text": "liberar ou recusar vários pedidos bem rápido não perde mais nenhum clique, nem quando você fecha a janela logo em seguida."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "os bônus dos seus acessórios voltam sozinhos ao colono do grupo de aventura quando o jogo os tira (por exemplo, depois de o colono cair)."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "o colono que perde o assentamento deixa de andar mais rápido nos pisos."
      },
      {
       "label": "Janela do RPG Skills:",
       "text": "os fundos das janelas não tiram mais o destaque dos botões quando o mouse passa por cima."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.9 - RPG Skills 🌟",
   "intro": "Classes, Kingdom and rewards tied to the new Necesse 1.4.0 content, plus tweaks and fixes. It also works with the game fix released on December 3. Each new feature can be turned off in the mod settings.",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "New weapons in the classes:",
       "text": "with a Cryo Cannon or Cryo Storm in hand, the Freezing Master effect lasts 50% longer. With a Venom Slicer or Venom Burster, the same goes for the Venomous Master. With Reapers Cry or the Ancient Skeleton Staff, the Summon Master calls 1 more minion."
      },
      {
       "label": "Defense trinkets:",
       "text": "each fan (Zephyr Fan, Thornwind Fan, Aegis Fan) and the Sanctuary Bracelet equipped gives +10% thorns to the Defense Master and +10% resilience gain to the Resilience Master, up to +30%."
      },
      {
       "label": "Incursions with modifiers:",
       "text": "each active modifier in the incursion gives +5% kill XP, up to +40%."
      },
      {
       "label": "New class: Corrupted Master.",
       "text": "It doesn't use your level points: it goes up 1 level on your first win over each of the 5 corrupted bosses (in the Sage and Grit fight each one counts, so it gives 2 levels). Each level gives +5% of all mod XP, and level 5 reaches +30%. The levels stay forever, even after you reset your points."
      },
      {
       "label": "Wealth Master:",
       "text": "each finished village quest gives extra coins, more at each level."
      },
      {
       "label": "Relic Master:",
       "text": "when you finish an incursion, a chance to get a Unique Enchanting Scroll, higher at each level."
      },
      {
       "label": "Explosive Miner:",
       "text": "on the surface, blasting a rock breaks the whole rock formation at once."
      },
      {
       "label": "Ranch Master:",
       "text": "a settler with the Animal Lover trait in the settlement makes taming 25% faster."
      },
      {
       "label": "Gourmet Master:",
       "text": "food eaten by settlers also lasts longer, based on the settlement leader's level."
      },
      {
       "label": "Realm Master:",
       "text": "at level 4, settler recreation gives 50% more XP. Couples sharing a room get 50% more."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "Personality Scroll:",
       "text": "on the settler sheet, the Kingdom window suggests which trait the scroll should replace."
      },
      {
       "label": "Couples in the Kingdom:",
       "text": "the Overview shows the settlement's couples and warns when a couple sleeps apart."
      },
      {
       "label": "Settlement raids:",
       "text": "the Overview says whether raids are already unlocked, still locked or turned off."
      },
      {
       "label": "Traits with the same name:",
       "text": "in Portuguese, the game calls two traits \"Aventureiro\". In the Kingdom window, the combat one shows as \"Aventureiro (combate)\"."
      },
      {
       "label": "Master Crafter:",
       "text": "in work priorities, crafting is highlighted for settlers with this trait."
      },
      {
       "label": "New icons:",
       "text": "every RPG Skills icon was redrawn by hand: classes, shop, chest filters and buttons."
      },
      {
       "label": "Leaner mod:",
       "text": "old parts that were no longer used are gone. Your progress stays the same."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Life Partner in the adventure party:",
       "text": "the combat XP bonus and light regeneration, when your Life Partner is in your party, work again on Necesse 1.4.0."
      },
      {
       "label": "Kingdom window:",
       "text": "if banishing a settler doesn't go through, they come back to the list in a few seconds, without closing the window."
      },
      {
       "label": "Kingdom window:",
       "text": "approving or refusing several requests very quickly no longer loses any click, even if you close the window right after."
      },
      {
       "label": "Realm Master:",
       "text": "your trinket bonuses come back on their own to the party settler when the game removes them (for example, after the settler is downed)."
      },
      {
       "label": "Realm Master:",
       "text": "a settler who loses their settlement no longer walks faster on floors."
      },
      {
       "label": "RPG Skills window:",
       "text": "window backgrounds no longer take the highlight away from buttons when the mouse passes over them."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.8",
  "tag": "major",
  "tagClass": "major",
  "tagKey": "changelog.tag.major",
  "total": 20,
  "pt": {
   "title": "🌟 Atualização 4.8 - RPG Skills 🌟",
   "intro": "O RPG Skills agora funciona com a atualização World Refined (1.4.0) do Necesse, e o conteúdo novo entra na sua progressão: incursões corrompidas, lazer novo dos colonos, romance e missões de vila.",
   "sections": [
    {
     "heading": "Incursões corrompidas",
     "icon": "⚔️",
     "items": [
      {
       "label": "XP própria:",
       "text": "Floresta Corrompida, Neve Corrompida, Pântano Corrompido e Deserto Corrompido dão XP própria."
      },
      {
       "label": "Nova ordem das incursões:",
       "text": "o XP de todas as incursões segue a nova ordem do jogo. Cada nível de incursão dá um pouco mais que o anterior. A Arena Solar, a Arena Lunar e a Depressão de Cristal subiram. O Ferro-velho, o Castelo Aracnídeo e o Cemitério desceram, porque o jogo os passou para níveis mais baixos."
      },
      {
       "label": "Chefes corrompidos:",
       "text": "o Ceifador Corrompido, a Rainha Criogênica Corrompida, o Guardião das Pragas Corrompido e o Sábio e Feroz corrompidos dão XP de chefe."
      },
      {
       "label": "Necromancia:",
       "text": "os monstros das incursões corrompidas entram no grimório, num grupo próprio. Os chefes corrompidos não podem virar lacaio."
      },
      {
       "label": "Necromancia:",
       "text": "o Faisão e o Demônio Cambalhota aparecem no grimório junto dos outros monstros da superfície."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Colonos",
     "icon": "🏰",
     "items": [
      {
       "label": "Lazer novo:",
       "text": "nadar, ler, ver as nuvens, soltar pipa, treinar no boneco, jogar pedrinhas, dançar na chuva, tirar um cochilo, fazer carinho num animal e beijar o parceiro de vida contam como lazer. Dão XP de lazer e aparecem como lazer na janela Reino."
      },
      {
       "label": "Parceiro de vida:",
       "text": "a ficha do colono na janela Reino mostra o parceiro de vida dele."
      },
      {
       "label": "Casal separado:",
       "text": "a janela Reino avisa quando o casal não dorme no mesmo quarto."
      },
      {
       "label": "Missões de vila:",
       "text": "concluir a missão de um aldeão de vila dá o mesmo XP de recrutar um colono."
      },
      {
       "label": "Colonos que caem:",
       "text": "o colono derrubado pode ser recrutado de novo. Agora ele só dá XP de recrutamento na primeira vez."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Traços dos colonos",
     "icon": "🎭",
     "items": [
      {
       "label": "Traços novos:",
       "text": "os 14 traços novos do jogo (Rico, Curioso, Insone, Dançarino da Chuva, Amante de Insetos, Abelha Ocupada, Tirador de Sonecas, Amante dos Animais e outros) têm nota, cor e o que pedem na janela Reino."
      },
      {
       "label": "Notas novas:",
       "text": "o jogo pôs limite na felicidade do Ecologista, do Jardineiro, do Lenhador e do Apreciador de Arte. Agora a nota S vale para os traços que dão 200 de felicidade ou mais."
      },
      {
       "label": "Profissão e traços combinando:",
       "text": "os traços novos também combinam com as profissões (o Fazendeiro gosta do Dançarino da Chuva, o Cuidador de Animais do Amante dos Animais, o Ferreiro do Artesão Mestre, o Guarda do Guarda-costas)."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "no nível 1, o Tirador de Sonecas também sai. No nível 4, saem também o Insone e a Abelha Ocupada, menos em quem combina com a profissão (o Mineiro continua Insone)."
      },
      {
       "label": "",
       "text": "Ao trocar um traço, o Mestre dos Reinos respeita os pares que o jogo proíbe (o Insone nunca fica junto do Tirador de Sonecas)."
      },
      {
       "label": "",
       "text": "Ao trocar um traço, a felicidade que vinha do traço antigo sai na hora."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Necesse 1.4.0",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "O mod agora é feito para o Necesse 1.4.0."
      },
      {
       "label": "Felicidade para todos do quarto:",
       "text": "voltou a funcionar."
      },
      {
       "label": "",
       "text": "As rochas das incursões corrompidas e as rochas novas da superfície funcionam com a mineração em veio."
      },
      {
       "label": "",
       "text": "O Pergaminho de Personalidade e o Pergaminho de Encantamento Único funcionam com a pilha maior da loja. Pergaminhos diferentes não se misturam na mesma pilha."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.8 - RPG Skills 🌟",
   "intro": "RPG Skills now works with Necesse's World Refined update (1.4.0), and the new content joins your progression: corrupted incursions, new settler recreation, romance and village quests.",
   "sections": [
    {
     "heading": "Corrupted incursions",
     "icon": "⚔️",
     "items": [
      {
       "label": "Their own XP:",
       "text": "Corrupted Forest, Corrupted Snow, Corrupted Swamp and Corrupted Desert give their own XP."
      },
      {
       "label": "New incursion order:",
       "text": "the XP of every incursion follows the game's new order. Each incursion tier gives a bit more than the one before. The Sun Arena, the Moon Arena and the Crystal Hollow went up. The Scrapyard, the Spider Castle and the Graveyard went down, because the game moved them to lower tiers."
      },
      {
       "label": "Corrupted bosses:",
       "text": "the Corrupted Reaper, Corrupted Cryo Queen, Corrupted Pest Warden and Corrupted Sage and Grit give boss XP."
      },
      {
       "label": "Necromancy:",
       "text": "the corrupted incursion monsters join the grimoire in their own group. Corrupted bosses can't become minions."
      },
      {
       "label": "Necromancy:",
       "text": "the Pheasant and the Tumble Devil show up in the grimoire with the other surface monsters."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Settlers",
     "icon": "🏰",
     "items": [
      {
       "label": "New recreation:",
       "text": "swimming, reading, cloud watching, flying a kite, practicing on a dummy, throwing pebbles, dancing in the rain, napping, petting an animal and kissing their Life Partner count as recreation. They give recreation XP and show up as recreation in the Kingdom window."
      },
      {
       "label": "Life Partner:",
       "text": "the settler sheet in the Kingdom window shows their Life Partner."
      },
      {
       "label": "Couple apart:",
       "text": "the Kingdom window warns you when a couple doesn't sleep in the same room."
      },
      {
       "label": "Village quests:",
       "text": "finishing a village villager's quest gives the same XP as recruiting a settler."
      },
      {
       "label": "Downed settlers:",
       "text": "a downed settler can be recruited again. Now they only give recruitment XP the first time."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Settler traits",
     "icon": "🎭",
     "items": [
      {
       "label": "New traits:",
       "text": "the game's 14 new traits (Wealthy, Dabbler, Insomniac, Rain Dancer, Bug Lover, Busy Bee, Napper, Animal Lover and more) have a grade, a color and what they ask for in the Kingdom window."
      },
      {
       "label": "New grades:",
       "text": "the game capped the happiness of the Ecologist, Gardener, Lumberjack and Art Connoisseur. Now grade S goes to traits that give 200 happiness or more."
      },
      {
       "label": "Professions and traits:",
       "text": "the new traits also fit professions (the Farmer likes the Rain Dancer, the Animal Keeper the Animal Lover, the Blacksmith the Master Crafter, the Guard the Bodyguard)."
      },
      {
       "label": "Realm Master:",
       "text": "at level 1, the Napper also leaves. At level 4, the Insomniac and the Busy Bee also leave, except on settlers whose profession fits them (the Miner stays Insomniac)."
      },
      {
       "label": "",
       "text": "When swapping a trait, the Realm Master respects the pairs the game forbids (an Insomniac is never a Napper too)."
      },
      {
       "label": "",
       "text": "When swapping a trait, the happiness from the old trait goes away right away."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Necesse 1.4.0",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "The mod is now made for Necesse 1.4.0."
      },
      {
       "label": "Happiness for the whole room:",
       "text": "works again."
      },
      {
       "label": "",
       "text": "Corrupted incursion rocks and the new surface rocks work with vein mining."
      },
      {
       "label": "",
       "text": "The Personality Scroll and the Unique Enchanting Scroll work with the bigger stacks from the shop. Different scrolls don't mix in the same stack."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.7",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 56,
  "pt": {
   "title": "🌟 Atualização 4.7 - RPG Skills 🌟",
   "intro": "As janelas do RPG Skills agora têm a cara do próprio jogo, a aba Reino virou uma janela grande para cuidar de cada colono e todos os ícones foram redesenhados do zero.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Visual do jogo:",
       "text": "as janelas do RPG Skills (Status, Classes, Loja, Necromancia, Reino e configurações) agora usam o visual do próprio Necesse."
      },
      {
       "label": "Visual do jogo:",
       "text": "as janelas seguem o tema de interface que você escolheu no jogo (Ghost, Primal ou Legacy)."
      },
      {
       "label": "Visual do jogo:",
       "text": "os cartões, as linhas escolhidas e as divisórias são as mesmas das janelas do jogo."
      },
      {
       "label": "Janela nova:",
       "text": "a janela do RPG Skills foi reorganizada. A barra da esquerda mostra sempre o seu nível, a barra de XP e os pontos para gastar, e as abas ganharam ícones."
      },
      {
       "label": "Janela nova:",
       "text": "a aba Status mostra os bônus em duas colunas."
      },
      {
       "label": "Janela nova:",
       "text": "a aba Classes virou uma lista, uma classe por linha com o ícone, os pontos e o nome, e o detalhe da classe escolhida ao lado."
      },
      {
       "label": "Janela nova:",
       "text": "a Loja mostra um item por linha, com o custo e os botões à direita. O Minerador Explosivo e a expansão da vila, que pedem muitos materiais, mostram o custo numa linha própria, sem cortar nenhum item."
      },
      {
       "label": "Janela nova:",
       "text": "a janela ficou maior."
      },
      {
       "label": "Janela nova:",
       "text": "na Necromancia, os espaços do ritual ficam em coluna à esquerda e o grimório em lista à direita, que rola sozinha sem tirar o ritual da tela."
      },
      {
       "label": "Janela nova:",
       "text": "o botão Zerar progressão ficou vermelho."
      },
      {
       "label": "Janela nova:",
       "text": "a aba, a categoria e a classe escolhidas ficam escuras, com uma marca clara ao lado, em vez do realce claro."
      },
      {
       "label": "Barras:",
       "text": "a barra de XP acima do inventário, a da aba Status e a dos lacaios agora são a barra do jogo, com o XP escrito dentro."
      },
      {
       "label": "Barras:",
       "text": "a barra acima do inventário mostra o nível e o XP num texto só (\"Nível 20   132.350 / 210.000\"), sem o quadro do nível e sem o aviso do bônus ao lado. O tempo do bônus de XP continua na aba Status."
      },
      {
       "label": "Barras:",
       "text": "as barras de atividade da janela Reino agora são a barra do jogo."
      },
      {
       "label": "Painel do Ritual:",
       "text": "o painel dos lacaios na tela agora usa a janela do jogo."
      },
      {
       "label": "Painel do Ritual:",
       "text": "cada espaço mostra só o ícone do lacaio, sem moldura, no tamanho dos itens. O lacaio descansando aparece apagado."
      },
      {
       "label": "Ícones novos:",
       "text": "os ícones das 34 classes foram redesenhados do zero, cada um mostrando o que a classe faz (a espada da Guerra, o arco do Atirador, a aljava da Redução, a caveira da Necromancia...)."
      },
      {
       "label": "Ícones novos:",
       "text": "os ícones da Loja, do bônus de XP, do botão do RPG Skills, dos filtros do baú e dos botões do baú também foram redesenhados."
      },
      {
       "label": "Ícones novos:",
       "text": "todos no tamanho dos itens do jogo, sem ficar borrados."
      },
      {
       "label": "Ícones sem moldura:",
       "text": "na Loja e na aba Necromancia aparece só o item, sem a moldura atrás."
      },
      {
       "label": "Ícone do baú:",
       "text": "o ícone em cima do baú agora é só o item, flutuando, sem balão, brasão ou placa. O botão que trocava esse estilo saiu da janela do baú."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Janela Reino",
     "icon": "👑",
     "items": [
      {
       "label": "Janela Reino:",
       "text": "o botão Reino do menu do assentamento agora abre uma janela grande, no visual da janela do RPG Skills, por cima do menu."
      },
      {
       "label": "Janela Reino:",
       "text": "a barra da esquerda mostra os números do reino (colonos, avisos, com cama e fora) e as seções Visão geral, Colonos, Pedidos e Avisos e ajustes."
      },
      {
       "label": "Colonos:",
       "text": "a lista mostra o rosto de cada colono, a profissão, o que ele está fazendo e os avisos. Ao clicar num colono, a ficha dele aparece ao lado."
      },
      {
       "label": "Ficha do colono:",
       "text": "dividida em cinco abas: Resumo, Equipamento, Trabalho, Casa e Colono."
      },
      {
       "label": "Ficha do colono:",
       "text": "a aba Equipamento mostra a arma, a armadura e os cosméticos que o colono está usando."
      },
      {
       "label": "Ficha do colono:",
       "text": "mostra a qualidade de vida, a felicidade, a fome, os avisos, o pedido de equipamento e o que ele está pensando."
      },
      {
       "label": "Ficha do colono:",
       "text": "comandos direto na ficha: seguir você, ficar de guarda onde está, dispensar ordens e se esconder com pouca vida."
      },
      {
       "label": "Ficha do colono:",
       "text": "as prioridades de trabalho de cada colono. Cada clique sobe a prioridade e outro botão liga e desliga o trabalho."
      },
      {
       "label": "Ficha do colono:",
       "text": "escolher cama, mostrar onde o colono está, a zona permitida e a dieta."
      },
      {
       "label": "Ficha do colono:",
       "text": "o equipamento: escolher o próprio equipamento nos baús, preferir conjuntos completos, o estilo e o filtro de equipamento, com os botões de estilo."
      },
      {
       "label": "Ficha do colono:",
       "text": "renomear, mudar de assentamento e expulsar (expulsar pede um segundo clique para confirmar)."
      },
      {
       "label": "Estilo de todos:",
       "text": "o botão que muda o estilo de todos os colonos fica em cima da lista de colonos."
      },
      {
       "label": "Pedidos:",
       "text": "o \"Sempre liberar\" fica no topo da seção Pedidos, e cada pedido tem o botão Ver colono."
      },
      {
       "label": "Pedidos:",
       "text": "Liberar, Recusar e Sempre liberar mudam na hora, sem esperar."
      },
      {
       "label": "Aviso de pedido:",
       "text": "clicar no aviso abre a janela Reino direto nos pedidos."
      },
      {
       "label": "Rosto do jogador:",
       "text": "a janela do RPG Skills mostra o rosto do seu personagem ao lado do nome."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Colonos e Mestre dos Reinos",
     "icon": "🏰",
     "items": [
      {
       "label": "Traços do colono:",
       "text": "a ficha mostra todos os traços do colono, cada um com a cor da sua nota (de S a D, pela felicidade que ele pode dar). Na lista de colonos, a letra do melhor traço aparece ao lado do nome."
      },
      {
       "label": "Traços do colono:",
       "text": "a aba Casa mostra o que cada traço pede no quarto e se já tem, se falta ou se algo atrapalha."
      },
      {
       "label": "Traços do colono:",
       "text": "nas prioridades de trabalho, o trabalho que o traço do colono gosta fica em destaque (o Lenhador corta árvores, o Jardineiro planta e aduba)."
      },
      {
       "label": "Profissão e traços combinando:",
       "text": "os traços agora fazem sentido com a profissão. O Mago tem o traço Mago e não é Lenhador; o Caçador é Arqueiro e pode ser Lenhador; o Guarda é Guerreiro."
      },
      {
       "label": "Profissão e traços combinando:",
       "text": "cada profissão tem os traços que combinam com ela, que aparecem 3 vezes mais (o Mago, Maníaco dos Glifos e Caseiro; o Fazendeiro, Jardineiro e Ecologista; o Explorador, Aventureiro e Viajante), e os que não combinam, que nunca aparecem (o Caçador não é Caseiro). Os colonos que você já tem trocam só o traço que não combina, uma vez. Dá para desligar nas configurações do mod."
      },
      {
       "label": "Estilo: a classe define:",
       "text": "novo estilo de equipamento. O colono procura a arma e a armadura do estilo da profissão dele (o Mago, magia; o Caçador, distância; o Guarda, corpo a corpo)."
      },
      {
       "label": "Mestre dos Reinos nível 1:",
       "text": "os colonos andam 50% mais rápido em pisos e caminhos, e preferem andar por eles."
      },
      {
       "label": "Mestre dos Reinos nível 2:",
       "text": "os colonos do seu grupo de aventura ganham os bônus dos seus acessórios (menos os de resiliência)."
      },
      {
       "label": "Mestre dos Reinos nível 3:",
       "text": "a loja de cada colono vende até 6 equipamentos do estilo da profissão dele que você já obteve no jogo (o Mago vende varinhas e armaduras mágicas), por 3 vezes o valor do item. Tudo o que ela já vendia passa a ter até o dobro de estoque, que enche com o tempo, como sempre."
      },
      {
       "label": "Mestre dos Reinos, traços melhores:",
       "text": "a cada nível, os traços ruins saem dos colonos e entram outros melhores no lugar, de preferência os que combinam com a profissão. Nível 1: Estressado e Desajeitado. Nível 2: Dependente do clima e Ajudante contratado. Nível 3: Pacifista em quem luta e Sanguinário em quem não luta. Nível 4: Turista, Aventureiro, Vingativo e Expedicionário. Nível 5: Colega de quarto, Amante da Praia e Prato Favorito. Nos níveis 4 e 5, quem combina com a profissão fica (o Explorador continua Aventureiro)."
      },
      {
       "label": "",
       "text": "Cada bônus novo do Mestre dos Reinos pode ser desligado nas configurações do mod."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "Felicidade para todos do quarto:",
       "text": "cada objeto de felicidade vale para todo colono que dorme no quarto, e cada tipo diferente soma (dois iguais contam uma vez). Dá para desligar nas configurações do mod."
      },
      {
       "label": "",
       "text": "Os textos do RPG Skills usam as cores do tema do jogo e ficam legíveis em qualquer tema."
      },
      {
       "label": "",
       "text": "As classes mostram os pontos com as barrinhas do jogo."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibilidade com o Safe Haven QOL",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "Com o Safe Haven ligado, os recursos de colono que o RPG Skills agora tem ficam só no RPG Skills, para nada valer duas vezes: o equipamento pela classe, a nota e a cor dos traços, o destaque do trabalho do traço, os colonos mais rápidos em pisos e caminhos, os acessórios no grupo de aventura e o estoque das lojas. Se você desligar nas configurações do RPG Skills os pisos e caminhos, os acessórios no grupo ou o estoque das lojas, o recurso do Safe Haven volta a valer."
      },
      {
       "label": "",
       "text": "A aba Felicidade e a prioridade de trabalho pelo traço do Safe Haven continuam ligadas."
      },
      {
       "label": "",
       "text": "Os quatro quadrados no centro do assentamento, que apareciam com o menu do assentamento aberto, agora vêm desligados. Dá para ligar de novo nas configurações do mod."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Alcance das Estações:",
       "text": "o alcance comprado na Loja não volta mais ao do jogo quando o mundo é fechado e aberto de novo. Quem já perdeu as compras precisa comprar de novo."
      },
      {
       "label": "Avisos do assentamento:",
       "text": "o colono expulso ou que mudou de assentamento sai dos avisos (como \"Aldeões estão com fome\"), em vez de ficar lá para sempre."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.7 - RPG Skills 🌟",
   "intro": "The RPG Skills windows now look like the game itself, the Kingdom tab became a large window to take care of each settler and every icon was redrawn from scratch.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "Game look:",
       "text": "the RPG Skills windows (Status, Classes, Shop, Necromancy, Kingdom and settings) now use Necesse's own look."
      },
      {
       "label": "Game look:",
       "text": "the windows follow the interface theme you picked in the game (Ghost, Primal or Legacy)."
      },
      {
       "label": "Game look:",
       "text": "cards, selected rows and dividers are the same as in the game's windows."
      },
      {
       "label": "New window:",
       "text": "the RPG Skills window was reorganized. The left bar always shows your level, XP bar and points to spend, and the tabs got icons."
      },
      {
       "label": "New window:",
       "text": "the Status tab shows the bonuses in two columns."
      },
      {
       "label": "New window:",
       "text": "the Classes tab is now a list, one class per row with its icon, points and name, and the selected class details beside it."
      },
      {
       "label": "New window:",
       "text": "the Shop shows one item per row, with the cost and buttons on the right. The Explosive Miner and the settlement expansion, which need many materials, show their cost on a line of its own, with no item cut off."
      },
      {
       "label": "New window:",
       "text": "the window is bigger."
      },
      {
       "label": "New window:",
       "text": "in Necromancy, the ritual slots are in a column on the left and the grimoire is a list on the right that scrolls on its own, keeping the ritual on screen."
      },
      {
       "label": "New window:",
       "text": "the Reset progression button is now red."
      },
      {
       "label": "New window:",
       "text": "the selected tab, category and class are dark with a light mark beside them, instead of the light highlight."
      },
      {
       "label": "Bars:",
       "text": "the XP bar above the inventory, the one in the Status tab and the minions' bars are now the game's bar, with the XP written inside."
      },
      {
       "label": "Bars:",
       "text": "the bar above the inventory shows the level and XP in a single text (\"Level 20   132,350 / 210,000\"), with no level box and no bonus notice beside it. The XP bonus timer is still in the Status tab."
      },
      {
       "label": "Bars:",
       "text": "the activity bars in the Kingdom window are now the game's bar."
      },
      {
       "label": "Ritual panel:",
       "text": "the on-screen minion panel now uses the game's window."
      },
      {
       "label": "Ritual panel:",
       "text": "each slot shows only the minion icon, with no frame, at item size. A resting minion is shown faded."
      },
      {
       "label": "New icons:",
       "text": "the icons of all 34 classes were redrawn from scratch, each one showing what the class does (the War sword, the Marksman bow, the Reduction quiver, the Necromancy skull...)."
      },
      {
       "label": "New icons:",
       "text": "the Shop, XP bonus, RPG Skills button, chest filter and chest button icons were redrawn too."
      },
      {
       "label": "New icons:",
       "text": "all at the game's item size, with no blur."
      },
      {
       "label": "Frameless icons:",
       "text": "the Shop and the Necromancy tab show only the item, with no frame behind it."
      },
      {
       "label": "Chest icon:",
       "text": "the icon above the chest is now just the item, floating, with no bubble, crest or sign. The button that changed this style was removed from the chest window."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Kingdom window",
     "icon": "👑",
     "items": [
      {
       "label": "Kingdom window:",
       "text": "the Kingdom button in the settlement menu now opens a large window, in the look of the RPG Skills window, on top of the menu."
      },
      {
       "label": "Kingdom window:",
       "text": "the left bar shows the kingdom numbers (settlers, warnings, with a bed and away) and the Overview, Settlers, Requests and Warnings and settings sections."
      },
      {
       "label": "Settlers:",
       "text": "the list shows each settler's face, job, what they are doing and their warnings. Click a settler to see their sheet beside it."
      },
      {
       "label": "Settler sheet:",
       "text": "split into five tabs: Summary, Equipment, Work, Home and Settler."
      },
      {
       "label": "Settler sheet:",
       "text": "the Equipment tab shows the weapon, armor and cosmetics the settler is using."
      },
      {
       "label": "Settler sheet:",
       "text": "shows quality of life, happiness, hunger, warnings, the equipment request and what they are thinking."
      },
      {
       "label": "Settler sheet:",
       "text": "commands right in the sheet: follow you, guard where they are, clear orders and hide on low health."
      },
      {
       "label": "Settler sheet:",
       "text": "each settler's work priorities. Each click raises the priority and another button turns the job on and off."
      },
      {
       "label": "Settler sheet:",
       "text": "pick a bed, show where the settler is, the allowed zone and the diet."
      },
      {
       "label": "Settler sheet:",
       "text": "equipment: manage their own equipment from storage, prefer complete armor sets, the style and the equipment filter, with the style buttons."
      },
      {
       "label": "Settler sheet:",
       "text": "rename, move to another settlement and banish (banish asks for a second click to confirm)."
      },
      {
       "label": "Everyone's style:",
       "text": "the button that changes the style of every settler is above the settlers list."
      },
      {
       "label": "Requests:",
       "text": "\"Always allow\" is at the top of the Requests section, and each request has a See settler button."
      },
      {
       "label": "Requests:",
       "text": "Allow, Refuse and Always allow change right away, with no wait."
      },
      {
       "label": "Request notice:",
       "text": "clicking the notice opens the Kingdom window right on the requests."
      },
      {
       "label": "Player face:",
       "text": "the RPG Skills window shows your character's face beside the name."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Settlers and Realm Master",
     "icon": "🏰",
     "items": [
      {
       "label": "Settler traits:",
       "text": "the sheet shows all of the settler's traits, each in the color of its grade (S to D, by the happiness it can give). In the settlers list, the letter of the best trait shows beside the name."
      },
      {
       "label": "Settler traits:",
       "text": "the Home tab shows what each trait wants in the room, and whether it is there, missing or something is in the way."
      },
      {
       "label": "Settler traits:",
       "text": "in the work priorities, the job the settler's trait likes is highlighted (the Lumberjack cuts trees, the Gardener plants and fertilizes)."
      },
      {
       "label": "Profession and traits that match:",
       "text": "traits now make sense with the profession. The Mage has the Mage trait and is not a Lumberjack; the Hunter is a Ranger and can be a Lumberjack; the Guard is a Warrior."
      },
      {
       "label": "Profession and traits that match:",
       "text": "each profession has traits that fit it, which show up 3 times more often (the Mage, Glyph Maniac and Indoorsy; the Farmer, Gardener and Ecologist; the Explorer, Adventurer and Voyager), and traits that don't, which never show up (the Hunter is never Indoorsy). Settlers you already have swap only the trait that doesn't fit, once. It can be turned off in the mod settings."
      },
      {
       "label": "Style: class decides:",
       "text": "new equipment style. The settler looks for the weapon and armor of their profession's style (the Mage, magic; the Hunter, ranged; the Guard, melee)."
      },
      {
       "label": "Realm Master level 1:",
       "text": "settlers walk 50% faster on floors and paths, and prefer walking on them."
      },
      {
       "label": "Realm Master level 2:",
       "text": "settlers in your party get your trinket bonuses (except resilience ones)."
      },
      {
       "label": "Realm Master level 3:",
       "text": "each settler's shop sells up to 6 pieces of gear of their profession's style that you already obtained in the game (the Mage sells wands and magic armor), for 3 times the item's value. Everything it already sold gets up to double stock, which fills up over time as usual."
      },
      {
       "label": "Realm Master, better traits:",
       "text": "at each level, bad traits leave your settlers and better ones take their place, preferably those that fit the profession. Level 1: Stressed and Clumsy. Level 2: Weatherbound and Hired Hand. Level 3: Pacifist on fighters and Bloodthirsty on non-fighters. Level 4: Tourist, Adventurer, Vengeful and Expeditioner. Level 5: Roomie, Beach Lover and Favorite Dish. At levels 4 and 5, traits that fit the profession stay (the Explorer stays an Adventurer)."
      },
      {
       "label": "",
       "text": "Each new Realm Master bonus can be turned off in the mod settings."
      }
     ],
     "cat": "colonos"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "Happiness for everyone in the room:",
       "text": "every happiness object counts for every settler sleeping in the room, and each different kind adds up (two of the same count once). It can be turned off in the mod settings."
      },
      {
       "label": "",
       "text": "RPG Skills texts use the game theme's colors and stay readable in any theme."
      },
      {
       "label": "",
       "text": "Classes show their points with the game's small bars."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibility with Safe Haven QOL",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "With Safe Haven on, the settler features RPG Skills now has stay only in RPG Skills, so nothing counts twice: gear by class, trait grades and colors, the trait job highlight, settlers faster on floors and paths, trinkets for the party and the shop stock. If you turn off floors and paths, party trinkets or shop stock in the RPG Skills settings, Safe Haven's feature works again."
      },
      {
       "label": "",
       "text": "Safe Haven's Happiness tab and job priority by trait stay on."
      },
      {
       "label": "",
       "text": "The four squares in the middle of the settlement, shown while the settlement menu is open, are now off by default. They can be turned back on in the mod settings."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Crafting Station Range:",
       "text": "the range bought in the Shop no longer goes back to the game's range when the world is closed and opened again. Purchases already lost need to be bought again."
      },
      {
       "label": "Settlement notices:",
       "text": "a banished settler, or one who moved to another settlement, leaves the notices (such as \"Settlers are hungry\"), instead of staying there forever."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.6",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 76,
  "pt": {
   "title": "🌟 Atualização 4.6 - RPG Skills 🌟",
   "intro": "Nova aba Reino para gerenciar os colonos, colonos que fazem o próprio equipamento, a profissão Cozinhar e mais espaços na Pedra de Casa.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Aba Reino:",
       "text": "nova aba no menu do assentamento."
      },
      {
       "label": "Aba Reino:",
       "text": "a visão geral mostra quantos colonos você tem e quantos têm cama, arma, armadura completa e conjunto completo."
      },
      {
       "label": "Aba Reino:",
       "text": "a visão geral mostra quantos colonos estão fora do assentamento."
      },
      {
       "label": "Aba Reino:",
       "text": "barras coloridas mostram o que os colonos estão fazendo, com o número e a porcentagem de cada atividade."
      },
      {
       "label": "Aba Reino:",
       "text": "as atividades são trabalhando, comendo, descansando, se divertindo, organizando, seguindo ordens, lutando, caído, em greve, fora e parado."
      },
      {
       "label": "Aba Reino:",
       "text": "o botão Ver de cada atividade lista os colonos nela."
      },
      {
       "label": "Aba Reino:",
       "text": "a aba se atualiza a cada 2 segundos, só enquanto está aberta."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando um colono está caído, preso, sem cama ou faminto."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando um colono está com a mochila cheia há mais de 30 segundos."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando um colono está com a qualidade de vida no mínimo."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando um colono está sem arma ou com menos de 3 peças de armadura."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando um colono usa peças de conjuntos diferentes."
      },
      {
       "label": "Avisos:",
       "text": "a aba Reino avisa quando a arma de um colono é de estilo diferente da armadura."
      },
      {
       "label": "Avisos:",
       "text": "clicar num aviso ou numa atividade mostra só os colonos com ela."
      },
      {
       "label": "Avisos:",
       "text": "cada jogador escolhe quais avisos quer ver, e a escolha vale só para ele."
      },
      {
       "label": "Lista de colonos:",
       "text": "mostra profissão, personalidade, qualidade de vida e felicidade de cada colono."
      },
      {
       "label": "Lista de colonos:",
       "text": "ordena por nome, profissão, qualidade de vida, felicidade, personalidade ou avisos."
      },
      {
       "label": "Lista de colonos:",
       "text": "abrir um colono mostra a fome, a felicidade, o que ele está fazendo e os pensamentos dele."
      },
      {
       "label": "Lista de colonos:",
       "text": "colonos longe demais aparecem como longe ou fora do mapa, sem detalhes até voltarem."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "novo botão no filtro de equipamento de cada colono, com três opções."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "Padrão do jogo deixa tudo como antes."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "A arma define mantém a arma do colono e prefere armaduras do mesmo estilo."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "O conjunto define prefere arma e peças do estilo do conjunto vestido."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "os estilos são corpo a corpo, distância, magia e invocação."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "a escolha fica salva no colono, e colonos de mundos antigos começam no Padrão do jogo."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "o botão Estilo de todos, no filtro de novos colonos, muda o estilo de todos os colonos, inclusive os que chegarem depois."
      },
      {
       "label": "Estilo do equipamento:",
       "text": "depois do Estilo de todos, cada colono ainda pode ser mudado no próprio filtro, e vale a escolha mais recente."
      },
      {
       "label": "Botões por estilo:",
       "text": "nova linha no filtro de equipamento com Corpo a corpo, Distância, Magia, Invocação e Outros."
      },
      {
       "label": "Botões por estilo:",
       "text": "cada botão libera ou bloqueia de uma vez todas as armaduras daquele estilo."
      },
      {
       "label": "Botões por estilo:",
       "text": "o conjunto vai inteiro: o peito e as botas que servem para vários estilos entram junto com o capacete de cada estilo (o botão Magia libera o Chapéu Rúnico e também o peito e as botas Rúnicos)."
      },
      {
       "label": "Botões por estilo:",
       "text": "o botão fica verde com tudo liberado, vermelho com tudo bloqueado e normal quando está misturado."
      },
      {
       "label": "Profissão Cozinhar:",
       "text": "nova profissão, com coluna própria nas prioridades de trabalho."
      },
      {
       "label": "Profissão Cozinhar:",
       "text": "a panela, o assador e a estação de cozinha passam a ser atendidos só por ela."
      },
      {
       "label": "Profissão Cozinhar:",
       "text": "a receita \"qualquer ingrediente\" da panela e as entregas nas estações continuam funcionando."
      },
      {
       "label": "Equipamento feito pelo colono:",
       "text": "o colono sem arma ou armadura melhor nos baús pede para fazer na bancada."
      },
      {
       "label": "Equipamento feito pelo colono:",
       "text": "ele escolhe o melhor que dá para fazer com os seus materiais, respeitando o filtro de equipamento e o estilo dele."
      },
      {
       "label": "Equipamento feito pelo colono:",
       "text": "o pedido aparece como aviso no assentamento, com o nome do colono e os itens."
      },
      {
       "label": "Equipamento feito pelo colono:",
       "text": "os jogadores do assentamento recebem uma mensagem no chat para conferir os pedidos na aba Reino, no máximo uma por minuto."
      },
      {
       "label": "Pedidos:",
       "text": "nova visão Pedidos na aba Reino, com o ícone e a quantidade de cada item e material do pedido (o nome aparece ao passar o mouse)."
      },
      {
       "label": "Pedidos:",
       "text": "botões Liberar e Recusar em cada pedido."
      },
      {
       "label": "Pedidos:",
       "text": "o pedido fica na lista até alguém decidir, mesmo com o colono em missão."
      },
      {
       "label": "Pedidos:",
       "text": "qualquer jogador com acesso ao assentamento pode decidir."
      },
      {
       "label": "Pedidos:",
       "text": "com Sempre liberar, o assentamento não pergunta mais."
      },
      {
       "label": "Pedidos:",
       "text": "o colono liberado passa a fabricação na frente dos outros trabalhos."
      },
      {
       "label": "Pedidos:",
       "text": "o colono liberado pega os materiais nos baús, faz um item por vez e veste cada um assim que fica pronto, sem passar pelo baú. A peça antiga vai para os baús."
      },
      {
       "label": "Pedidos:",
       "text": "o colono que sai em missão no meio continua a fabricação quando volta."
      },
      {
       "label": "Pedidos:",
       "text": "o pedido recusado vira o aviso Precisa de equipamento na aba Reino, com a lista do que colocar nos baús."
      },
      {
       "label": "Pedidos:",
       "text": "o aviso Precisa de equipamento some quando o colono pega os itens."
      },
      {
       "label": "Pedidos:",
       "text": "o colono só pede de novo quando o que ele precisa muda."
      },
      {
       "label": "Pedidos:",
       "text": "sem pedido na lista, a visão Pedidos explica o motivo: nenhuma bancada que faça equipamento, falta de materiais nos baús, colonos que já usam o melhor ou que não escolhem o próprio equipamento."
      },
      {
       "label": "Pedra de Casa:",
       "text": "novo cartão na Loja que compra mais um espaço de Pedra do Caminho na Pedra de Casa."
      },
      {
       "label": "Pedra de Casa:",
       "text": "cada espaço comprado vale em todos os assentamentos que são seus."
      },
      {
       "label": "Pedra de Casa:",
       "text": "até 50 espaços extras por padrão."
      },
      {
       "label": "Pedra de Casa:",
       "text": "o primeiro espaço custa 1500 moedas, e cada compra seguinte custa 500 moedas a mais."
      },
      {
       "label": "Pedra de Casa:",
       "text": "os espaços comprados ficam no seu personagem e nunca se perdem ao atualizar o mod."
      },
      {
       "label": "Configuração:",
       "text": "liga e desliga os botões por estilo, a profissão Cozinhar e o colono que faz o próprio equipamento."
      },
      {
       "label": "Configuração:",
       "text": "com a profissão Cozinhar desligada, as estações de cozinha voltam ao trabalho comum de fabricação."
      },
      {
       "label": "Configuração:",
       "text": "ajusta quantos pontos de qualidade de vida mínima cada nível do Mestre dos Reinos dá, de 0 (desliga) até 10."
      },
      {
       "label": "Configuração:",
       "text": "o dono do mundo ajusta o custo dos espaços da Pedra de Casa."
      },
      {
       "label": "Configuração:",
       "text": "o dono do mundo ajusta quantos espaços dá para comprar, de 0 (desliga a compra) até 500."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "As abas do menu do assentamento dividem a largura pelo tamanho do nome."
      },
      {
       "label": "",
       "text": "Nomes longos de aba, como \"Prioridades de trabalho\", aparecem inteiros."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Os colonos pesam menos no jogo em assentamentos grandes."
      },
      {
       "label": "",
       "text": "Os bônus de rancho e de pesca do assentamento pesam menos no jogo."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Compatibilidade com o Safe Haven QOL",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "Com o equipamento por classe do Safe Haven ligado, o colono em A arma define ou O conjunto define segue a sua escolha."
      },
      {
       "label": "",
       "text": "O colono em Padrão do jogo continua preferindo o equipamento da classe do Safe Haven."
      },
      {
       "label": "",
       "text": "A aba Reino convive com a aba Felicidade do Safe Haven, sem nomes de aba cortados."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Mestre dos Reinos",
     "icon": "👑",
     "items": [
      {
       "label": "",
       "text": "Cada nível da classe garante 1 ponto de qualidade de vida mínima aos colonos: 1 no nível 1 até 5 no nível 5."
      },
      {
       "label": "",
       "text": "O colono novo já chega com essa qualidade de vida e os bônus dela."
      },
      {
       "label": "",
       "text": "A qualidade de vida continua subindo acima do mínimo do jeito normal do jogo."
      },
      {
       "label": "",
       "text": "O aviso \"Os colonos têm baixa qualidade de vida\" não aparece mais com a classe."
      },
      {
       "label": "",
       "text": "A aba Reino mostra a qualidade de vida média dos colonos e quantos estão no nível máximo."
      },
      {
       "label": "",
       "text": "A aba Reino avisa quando a felicidade de um colono chega perto do ponto de greve."
      },
      {
       "label": "",
       "text": "O aviso de greve some no nível máximo da classe, em que os colonos não entram mais em greve."
      },
      {
       "label": "",
       "text": "Os colonos cozinham 25% mais rápido, ajustável de 0% a 100%."
      },
      {
       "label": "",
       "text": "Os colonos fazem o próprio equipamento 25% mais rápido, ajustável de 0% a 100%."
      }
     ],
     "cat": "colonos"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.6 - RPG Skills 🌟",
   "intro": "New Kingdom tab to manage settlers, settlers that make their own gear, the Cooking job and more Homestone spaces.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "Kingdom tab:",
       "text": "new tab in the settlement menu."
      },
      {
       "label": "Kingdom tab:",
       "text": "the overview shows how many settlers you have and how many have a bed, a weapon, full armor and a full set."
      },
      {
       "label": "Kingdom tab:",
       "text": "the overview shows how many settlers are away from the settlement."
      },
      {
       "label": "Kingdom tab:",
       "text": "colored bars show what settlers are doing, with the number and percentage for each activity."
      },
      {
       "label": "Kingdom tab:",
       "text": "the activities are working, eating, resting, having fun, organizing, following orders, fighting, downed, on strike, away and idle."
      },
      {
       "label": "Kingdom tab:",
       "text": "each activity's Show button lists the settlers in it."
      },
      {
       "label": "Kingdom tab:",
       "text": "the tab updates every 2 seconds, only while it is open."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler is downed, trapped, without a bed or starving."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler's backpack has been full for more than 30 seconds."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler's quality of life is at the minimum."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler has no weapon or fewer than 3 armor pieces."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler wears pieces from different sets."
      },
      {
       "label": "Warnings:",
       "text": "the Kingdom tab warns when a settler's weapon is a different style from the armor."
      },
      {
       "label": "Warnings:",
       "text": "clicking a warning or an activity shows only the settlers with it."
      },
      {
       "label": "Warnings:",
       "text": "each player picks which warnings to see, and the choice is just for them."
      },
      {
       "label": "Settler list:",
       "text": "shows each settler's job, personality, quality of life and happiness."
      },
      {
       "label": "Settler list:",
       "text": "sorts by name, job, quality of life, happiness, personality or warnings."
      },
      {
       "label": "Settler list:",
       "text": "opening a settler shows hunger, happiness, what they are doing and their thoughts."
      },
      {
       "label": "Settler list:",
       "text": "settlers too far away show as far away or off the map, with no details until they come back."
      },
      {
       "label": "Gear style:",
       "text": "new button in each settler's equipment filter, with three options."
      },
      {
       "label": "Gear style:",
       "text": "Game default keeps everything as before."
      },
      {
       "label": "Gear style:",
       "text": "Weapon decides keeps the settler's weapon and prefers armor of the same style."
      },
      {
       "label": "Gear style:",
       "text": "Armor set decides prefers a weapon and pieces matching the set being worn."
      },
      {
       "label": "Gear style:",
       "text": "the styles are melee, ranged, magic and summon."
      },
      {
       "label": "Gear style:",
       "text": "the choice is saved on the settler, and settlers from older worlds start on Game default."
      },
      {
       "label": "Gear style:",
       "text": "the Everyone's style button, in the new settlers filter, changes the style of every settler, including those who arrive later."
      },
      {
       "label": "Gear style:",
       "text": "after Everyone's style, each settler can still be changed in their own filter, and the most recent choice counts."
      },
      {
       "label": "Style buttons:",
       "text": "new row in the equipment filter with Melee, Ranged, Magic, Summon and Other."
      },
      {
       "label": "Style buttons:",
       "text": "each button allows or blocks every armor piece of that style at once."
      },
      {
       "label": "Style buttons:",
       "text": "the whole set goes together: chest pieces and boots shared by several styles come along with the helmet of each style (the Magic button allows the Runic Hat and also the Runic chest and boots)."
      },
      {
       "label": "Style buttons:",
       "text": "the button turns green with everything allowed, red with everything blocked and normal when mixed."
      },
      {
       "label": "Cooking job:",
       "text": "new job, with its own column in the work priorities."
      },
      {
       "label": "Cooking job:",
       "text": "the cooking pot, the roasting station and the cooking station are now handled only by it."
      },
      {
       "label": "Cooking job:",
       "text": "the cooking pot's \"any ingredient\" recipe and deliveries to stations keep working."
      },
      {
       "label": "Settler-made gear:",
       "text": "a settler with no better weapon or armor in the chests asks to make it at a workstation."
      },
      {
       "label": "Settler-made gear:",
       "text": "they pick the best they can make with your materials, following their equipment filter and style."
      },
      {
       "label": "Settler-made gear:",
       "text": "the request shows as a settlement notice, with the settler's name and the items."
      },
      {
       "label": "Settler-made gear:",
       "text": "the settlement's players get a chat message to check the requests in the Kingdom tab, at most once a minute."
      },
      {
       "label": "Requests:",
       "text": "new Requests view in the Kingdom tab, with the icon and amount of each item and material in the request (the name shows on hover)."
      },
      {
       "label": "Requests:",
       "text": "Allow and Refuse buttons on each request."
      },
      {
       "label": "Requests:",
       "text": "the request stays in the list until someone decides, even with the settler on a mission."
      },
      {
       "label": "Requests:",
       "text": "any player with access to the settlement can decide."
      },
      {
       "label": "Requests:",
       "text": "with Always allow, the settlement stops asking."
      },
      {
       "label": "Requests:",
       "text": "an allowed settler puts the crafting ahead of their other work."
      },
      {
       "label": "Requests:",
       "text": "an allowed settler takes the materials from the chests, makes one item at a time and puts each one on as soon as it is done, without going through the chests. The old piece goes to the chests."
      },
      {
       "label": "Requests:",
       "text": "a settler who leaves on a mission halfway carries on crafting when they come back."
      },
      {
       "label": "Requests:",
       "text": "a refused request becomes the Needs gear warning in the Kingdom tab, with the list of what to put in the chests."
      },
      {
       "label": "Requests:",
       "text": "the Needs gear warning goes away when the settler takes the items."
      },
      {
       "label": "Requests:",
       "text": "the settler only asks again when what they need changes."
      },
      {
       "label": "Requests:",
       "text": "with no requests in the list, the Requests view explains why: no workstation that makes gear, missing materials in the chests, settlers who already use the best or who do not choose their own equipment."
      },
      {
       "label": "Homestone:",
       "text": "new Shop card that buys one more Waystone space on the Homestone."
      },
      {
       "label": "Homestone:",
       "text": "each space bought counts in every settlement you own."
      },
      {
       "label": "Homestone:",
       "text": "up to 50 extra spaces by default."
      },
      {
       "label": "Homestone:",
       "text": "the first space costs 1500 coins, and each next purchase costs 500 coins more."
      },
      {
       "label": "Homestone:",
       "text": "spaces bought stay on your character and are never lost when the mod updates."
      },
      {
       "label": "Settings:",
       "text": "turn the style buttons, the Cooking job and settler-made gear on or off."
      },
      {
       "label": "Settings:",
       "text": "with the Cooking job off, the cooking stations go back to the regular crafting job."
      },
      {
       "label": "Settings:",
       "text": "set how many points of minimum quality of life each Realm Master level gives, from 0 (off) up to 10."
      },
      {
       "label": "Settings:",
       "text": "the world owner sets the cost of Homestone spaces."
      },
      {
       "label": "Settings:",
       "text": "the world owner sets how many spaces can be bought, from 0 (turns the purchase off) up to 500."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Settlement menu tabs split the width by the size of their names."
      },
      {
       "label": "",
       "text": "Long tab names, like \"Work priorities\", show in full."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Settlers weigh less on the game in big settlements."
      },
      {
       "label": "",
       "text": "The settlement's ranch and fishing bonuses weigh less on the game."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Compatibility with Safe Haven QOL",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "With Safe Haven's class gear on, a settler on Weapon decides or Armor set decides follows your choice."
      },
      {
       "label": "",
       "text": "A settler on Game default keeps preferring Safe Haven's class gear."
      },
      {
       "label": "",
       "text": "The Kingdom tab works alongside Safe Haven's Happiness tab, with no cut-off tab names."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Realm Master",
     "icon": "👑",
     "items": [
      {
       "label": "",
       "text": "Each class level guarantees settlers 1 point of minimum quality of life: 1 at level 1 up to 5 at level 5."
      },
      {
       "label": "",
       "text": "New settlers arrive with that quality of life and its bonuses."
      },
      {
       "label": "",
       "text": "Quality of life keeps rising above the minimum the game's usual way."
      },
      {
       "label": "",
       "text": "The \"Settlers have low quality of life\" notice no longer shows with the class."
      },
      {
       "label": "",
       "text": "The Kingdom tab shows the settlers' average quality of life and how many are at the top level."
      },
      {
       "label": "",
       "text": "The Kingdom tab warns when a settler's happiness gets close to the strike point."
      },
      {
       "label": "",
       "text": "The strike warning goes away at the class's top level, where settlers no longer go on strike."
      },
      {
       "label": "",
       "text": "Settlers cook 25% faster, adjustable from 0% to 100%."
      },
      {
       "label": "",
       "text": "Settlers make their own gear 25% faster, adjustable from 0% to 100%."
      }
     ],
     "cat": "colonos"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.5",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 9,
  "pt": {
   "title": "🌟 Atualização 4.5 - RPG Skills 🌟",
   "intro": "A 4.5 deixa o Mestre do Loot bem mais forte, chegando a 5x no nível 5, dá aos lacaios da Necromancia uma nova inteligência de combate, mais rápida a cada nível, e deixa o jogo mais leve ao andar e explorar o mapa e ao usar acessórios que brilham.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Multiplicador do Mestre do Loot na configuração:",
       "text": "uma opção nova escolhe quanto o Mestre do Loot multiplica no nível 5 (de 2x a 50x, padrão 5x). Do nível 2 em diante, o loot sobe aos poucos até esse valor."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Melhorias",
     "icon": "⚙️",
     "items": [
      {
       "label": "Mestre do Loot até 5x:",
       "text": "em vez de só uma chance de dobrar, o loot agora cresce a cada nível: no nível 1, <strong>50% de chance de 2x</strong>; nos níveis 2 a 5, sempre <strong>2x</strong>, <strong>3x</strong>, <strong>4x</strong> e <strong>5x</strong>. A economia de ingredientes do nível 5 continua igual."
      },
      {
       "label": "Lacaios da Necromancia mais rápidos a cada nível:",
       "text": "além do dano, os lacaios agora ganham <strong>velocidade de ataque</strong> (até +75%) e <strong>velocidade de movimento</strong> (até +50%) ao subir de nível e com a Maestria. A velocidade total do lacaio tem um teto fixo de 2x, para ele nunca sair voando pelo mapa. A velocidade de ataque vale para todo tipo de ataque: golpes, tiros, magias e dano por encostar. Os valores aparecem no cartão do lacaio no Grimório."
      },
      {
       "label": "Nova inteligência dos lacaios:",
       "text": "os lacaios da Necromancia ganharam um jeito próprio de lutar. Eles atacam o inimigo que você está acertando (ou que está te atacando); se não houver, o inimigo mais perto deles ao seu redor. Vão direto até ficar no alcance do seu ataque, param ali e atacam sem parar, sem vagar, fugir ou ficar andando para lá e para cá. Sem inimigos, ficam do seu lado. Cada lacaio usa só o estilo de ataque do monstro (o tiro ou a magia dele, o golpe com a animação dele ou o dano ao encostar), sem a sequência de ataques e pausas que o monstro tinha. Os ataques saem num ritmo constante, com no máximo meio segundo entre um e outro, e ficam mais rápidos com o nível. Isso vale para todos os lacaios, inclusive os que voavam em círculos em volta dos inimigos sem atacar e os que se teleportavam sozinhos, como o Aprendiz do Vazio."
      },
      {
       "label": "Tiros e magias que acertam:",
       "text": "os projéteis dos lacaios agora viram com força para o inimigo, miram direto quando chegam perto (sem ficar girando em volta dele) e voam o bastante para alcançá-lo."
      },
      {
       "label": "Lacaios sem \"teletransporte\":",
       "text": "a posição dos lacaios agora é atualizada várias vezes por segundo para todos os jogadores (antes era só de tempos em tempos, e o lacaio \"pulava\" quando a posição certa chegava). A velocidade do lacaio também é a mesma para todos, inclusive lacaios que são animais, então ele anda liso."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Desempenho",
     "icon": "🚀",
     "items": [
      {
       "label": "Andar e explorar o mapa sem travar:",
       "text": "com o alcance maior de descoberta do mapa (Mestre das Cavernas e Mestre da Construção), andar pelo mundo pesava muito, porque toda a área em volta era revelada de novo a cada poucos passos. Agora só a parte nova que entrou no alcance é revelada, e a área inteira só de vez em quando. O mapa é revelado do mesmo jeito."
      },
      {
       "label": "Acessórios que brilham mais leves:",
       "text": "o brilho extra do Cinto brilhante e da Lanterna de fogo-fátuo com a Ruína da Escuridão pesa bem menos a cada instante, sem mudar a luz."
      },
      {
       "label": "Jogo mais leve no geral:",
       "text": "os textos do mod deixaram de procurar o idioma do jogo do zero várias vezes por quadro; fazendas grandes pesam menos no servidor, porque cada planta é conferida no máximo uma vez por segundo (o crescimento acelerado continua igual); os bônus de classe, o alcance de interação e a caça aos cavernídeos pelos lacaios refazem as contas só quando algo muda."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.5 - RPG Skills 🌟",
   "intro": "4.5 makes Loot Master much stronger, reaching 5x at level 5, gives Necromancy minions a new combat intelligence that gets faster every level, and makes the game lighter when walking and exploring the map and when using glowing trinkets.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "Loot Master multiplier in the settings:",
       "text": "a new option picks how much Loot Master multiplies at level 5 (from 2x to 50x, default 5x). From level 2 on, loot rises step by step up to that value."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Improvements",
     "icon": "⚙️",
     "items": [
      {
       "label": "Loot Master up to 5x:",
       "text": "instead of just a chance to double, loot now grows at every level: at level 1, a <strong>50% chance of 2x</strong>; at levels 2 to 5, always <strong>2x</strong>, <strong>3x</strong>, <strong>4x</strong> and <strong>5x</strong>. The level 5 ingredient saving stays the same."
      },
      {
       "label": "Faster Necromancy minions every level:",
       "text": "besides damage, minions now gain <strong>attack speed</strong> (up to +75%) and <strong>movement speed</strong> (up to +50%) as they level up and with Mastery. The minion's total speed has a fixed cap of 2x, so it never zooms across the map. Attack speed works for every kind of attack: strikes, shots, spells and contact damage. The values show on the minion's card in the Grimoire."
      },
      {
       "label": "New minion intelligence:",
       "text": "Necromancy minions got their own way of fighting. They attack the enemy you are hitting (or that is attacking you); if there is none, the enemy closest to them around you. They go straight until they are in range of their attack, stop there and attack nonstop, without wandering, running away or pacing back and forth. With no enemies, they stay by your side. Each minion uses only the monster's attack style (its shot or spell, its strike with its animation, or contact damage), without the attack sequence and pauses the monster had. Attacks come out at a steady pace, at most half a second apart, and get faster with level. This applies to every minion, including those that circled around enemies without attacking and those that teleported on their own, like the Void Apprentice."
      },
      {
       "label": "Shots and spells that hit:",
       "text": "minion projectiles now turn hard toward the enemy, aim straight at it when close (no more circling around it) and fly far enough to reach it."
      },
      {
       "label": "No more minion \"teleporting\":",
       "text": "minion positions are now updated several times per second for every player (before it was only every few seconds, and the minion \"jumped\" when the right position arrived). The minion's speed is also the same for everyone, including minions that are animals, so it moves smoothly."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Performance",
     "icon": "🚀",
     "items": [
      {
       "label": "Walk and explore the map without stutter:",
       "text": "with the bigger map discovery range (Cavern Master and Construction Master), walking around was heavy, because the whole area around you was revealed again every few steps. Now only the new part that came into range is revealed, and the whole area only now and then. The map is revealed the same way."
      },
      {
       "label": "Lighter glowing trinkets:",
       "text": "the extra glow of the Shine belt and the Will-o'-wisp lantern with Dark Ruin costs much less every moment, without changing the light."
      },
      {
       "label": "Lighter game overall:",
       "text": "the mod's texts no longer look up the game language from scratch several times per frame; big farms weigh less on the server, since each plant is checked at most once per second (faster growth stays the same); class bonuses, interaction range and minions hunting cavelings only redo their math when something changes."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.4",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 28,
  "pt": {
   "title": "🌟 Atualização 4.4 - RPG Skills 🌟",
   "intro": "A 4.4 deixa você comprar mais espaço na sua própria mochila, aumenta o limite dos baús para 500 slots, troca o contorno dos lacaios por uma aura e faz os moradores levarem minérios e sementes direto para fornalhas e composteiras, deixa a panela cozinhar qualquer receita, adiciona os bônus de XP 25x e 50x e faz o Minerador de Veios obedecer de verdade ao valor da configuração. O Mestre dos Reinos também ficou mais forte: a felicidade mínima dos moradores agora começa em 50.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Slots do inventário na loja:",
       "text": "a loja ganhou um cartão novo, \"Slots do inventário\". Cada compra dá <strong>+10 slots</strong> no seu inventário, até <strong>500</strong> no total. A compra é só sua e fica com o seu personagem, inclusive quando o mod é atualizado. O preço sobe um pouco a cada compra e aparece no cartão antes de comprar."
      },
      {
       "label": "Inventário com rolagem:",
       "text": "quando o inventário passa dos 50 slots de sempre, ele ganha uma barra de rolagem. A barra de atalhos continua no mesmo lugar, na primeira linha."
      },
      {
       "label": "Baús até 500 slots:",
       "text": "o limite dos slots extras de baú subiu de 400 para 500, igual ao do inventário. Quem já tinha o limite de 400 na configuração passa para 500 sozinho; um limite que você mudou à mão continua como está."
      },
      {
       "label": "Aura nos lacaios:",
       "text": "o contorno dos aliados da Necromancia virou uma aura suave em volta do corpo. Dourada nos lacaios permanentes do ritual e branca nos temporários do Exército dos Mortos."
      },
      {
       "label": "Moradores abastecem as estações:",
       "text": "ao guardar um item, inclusive a colheita que estão carregando, os moradores agora dão prioridade às fornalhas, composteiras e outras estações que tenham uma receita configurada para ele, antes dos baús. O que não couber na estação vai para o baú, como sempre. Estações sem receita daquele item não mudam nada."
      },
      {
       "label": "Composteira só com sementes:",
       "text": "o filtro de ingredientes do fertilizante ganhou o botão \"Somente sementes\". Com o filtro ajustado, os moradores levam as sementes direto para a composteira. Sem ajustar o filtro, ela não recebe a colheita inteira."
      },
      {
       "label": "Janela dos moradores em português:",
       "text": "felicidade, pensamentos e personalidades dos moradores agora aparecem em português, mesmo quando o jogo mostrava esses textos em inglês."
      },
      {
       "label": "Bônus de XP 25x e 50x:",
       "text": "a loja ganhou dois multiplicadores novos, com preço proporcional aos outros, e dois atalhos para configurar nos controles."
      },
      {
       "label": "Slots da loja por baú:",
       "text": "cada baú agora tem um botão para ativar ou desativar os slots comprados. Desativado, ele fica no tamanho padrão. Se o baú estiver cheio demais para encolher, nada muda e nenhum item se perde."
      },
      {
       "label": "Caixas térmicas com slots da loja:",
       "text": "as caixas térmicas também ganham os slots comprados e o mesmo botão. Os filtros da janela delas mostram só comida."
      },
      {
       "label": "Slot do item em destaque:",
       "text": "o item que aparece em cima do baú agora é escolhido em um slot próprio, à esquerda do botão da moldura na janela do baú. Clique segurando o item: ele continua com você e fica ali como um item fantasma. Com a mão vazia, o clique tira o item do slot."
      },
      {
       "label": "Fertilizante só de sementes:",
       "text": "a composteira ganhou uma receita nova na lista de receitas, com o ícone de uma semente, que usa apenas sementes. Com ela na composteira, os moradores levam as sementes direto para lá."
      },
      {
       "label": "Panela com \"Qualquer receita\":",
       "text": "a panela ganhou a receita \"Qualquer receita\" na lista de receitas dos moradores. Com ela, os moradores cozinham qualquer prato da panela que tenha os ingredientes nos baús da vila, variando entre os pratos. Os modos \"fazer X vezes\", \"até ter X\" e \"sempre\" funcionam como nas outras receitas (no \"até ter X\", vale para cada prato). Ela não aparece na sua bancada."
      },
      {
       "label": "Botão de cor do baú no lugar certo (Safe Haven QOL):",
       "text": "com o Safe Haven QOL, o botão de cor do baú fica fixo logo à direita do botão de renomear."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Melhorias",
     "icon": "⚙️",
     "items": [
      {
       "label": "Mestre dos Reinos mais útil desde o começo:",
       "text": "a felicidade mínima dos moradores agora é 50, 60, 70, 80 e 100 nos níveis 1 a 5. A qualidade de vida para de cair já no nível 1 e passa a subir no nível 4."
      },
      {
       "label": "Limites de alcance até 500:",
       "text": "o máximo de blocos do Minerador de Veios, o alcance das estações de criação, o raio do empilhamento rápido, o raio do XP em equipe e o raio de ataque das invocações agora podem chegar a 500 na configuração. Valores muito altos podem pesar em mundos grandes."
      },
      {
       "label": "Rolagem mais suave nos slots:",
       "text": "nos baús grandes e no inventário, cada clique da roda do mouse anda exatamente uma linha de slots, sem parar no meio de uma linha. No touchpad, a rolagem vai somando até completar uma linha."
      },
      {
       "label": "Jogo mais leve:",
       "text": "a aura dos lacaios e o ícone em cima dos baús pesam menos a cada quadro, a janela do baú não fica mais ocupando memória depois de fechada, e os moradores decidem mais rápido em qual estação guardar a colheita."
      },
      {
       "label": "Nenhum item se perde:",
       "text": "se o limite de slots do inventário for diminuído na configuração, os itens das linhas que sumiriam vão para os espaços vazios. Se não houver espaço, o inventário fica do tamanho necessário para guardar tudo."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🔧",
     "items": [
      {
       "label": "Alcance das Estações não volta mais para 15:",
       "text": "o alcance comprado na loja voltava ao normal toda vez que o jogo era reiniciado no jogo solo (e para quem hospeda o mundo). Agora ele fica salvo no mundo."
      },
      {
       "label": "Textos da aba Status não saem mais do cartão:",
       "text": "bônus com nome ou descrição longos (como o da Necromancia) cortavam o nome e passavam por cima do cartão de baixo. Agora, quando não cabem lado a lado, o nome fica em cima e o valor embaixo, e o cartão cresce para caber tudo."
      },
      {
       "label": "Minerador de Veios obedece à configuração:",
       "text": "o minério ignorava o máximo de blocos, e o modo avançado parava em 20 blocos e 3 blocos de distância, não importava o valor escolhido. Agora a mineração vai até o número configurado, em qualquer modo. Atenção: no valor padrão de 20, veios maiores agora param em 20 blocos."
      },
      {
       "label": "Opções da configuração que não faziam nada:",
       "text": "desligar Administração Rica agora remove o bônus de XP dos colonos, e desligar Administração Rica ou Especialista em Incursão tira essas passivas da lista. Multiplicador de XP removido da configuração fica indisponível na loja."
      },
      {
       "label": "Comando de slots de baú:",
       "text": "o comando de administrador agora respeita o limite e o passo de slots da configuração, e as mensagens dele mostram os números da configuração."
      },
      {
       "label": "Aura dos lacaios:",
       "text": "a aura agora aparece em todos os lacaios, inclusive nos de corpo humano, em dourado nos permanentes e em branco nos temporários."
      },
      {
       "label": "Mestre dos Reinos:",
       "text": "os moradores não ficam mais andando travados com o piso de felicidade, e a Aura de Liderança agora vale do mesmo jeito na tela e no jogo."
      },
      {
       "label": "Mestre Gourmet:",
       "text": "agora come da Lancheira, do primeiro slot em diante, e só depois procura no inventário. Comidas que fazem mal, como carne e ovos crus, são ignoradas."
      },
      {
       "label": "Textos do console do jogo:",
       "text": "as mensagens de chat não mostram mais códigos estranhos, e os acentos aparecem certos."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.4 - RPG Skills 🌟",
   "intro": "4.4 lets you buy more room in your own backpack, raises the chest limit to 500 slots, swaps the minion outline for an aura and makes settlers take ores and seeds straight to forges and compost bins, lets the cooking pot cook any recipe, adds the 25x and 50x XP bonuses and makes Vein Miner actually follow the configured value. Realm Master also got stronger: minimum settler happiness now starts at 50.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "Inventory slots in the shop:",
       "text": "the shop has a new \"Inventory slots\" card. Each purchase gives <strong>+10 slots</strong> to your inventory, up to <strong>500</strong> in total. The purchase is yours alone and stays with your character, including when the mod updates. The price goes up a little with each purchase and shows on the card before you buy."
      },
      {
       "label": "Scrolling inventory:",
       "text": "once your inventory goes past the usual 50 slots, it gets a scroll bar. The hotbar stays where it always was, on the first row."
      },
      {
       "label": "Chests up to 500 slots:",
       "text": "the limit for extra chest slots went up from 400 to 500, the same as the inventory. If your settings had the 400 limit, it moves to 500 by itself; a limit you changed by hand stays as it is."
      },
      {
       "label": "Minion aura:",
       "text": "the outline on Necromancy allies is now a soft aura around their body. Gold on permanent ritual minions and white on the temporary ones from the Army of the Dead."
      },
      {
       "label": "Settlers supply your stations:",
       "text": "when storing an item, including the harvest they are carrying, settlers now put forges, compost bins and other stations with a recipe set up for it ahead of chests. Whatever doesn't fit in the station goes to a chest, as usual. Stations with no recipe for that item change nothing."
      },
      {
       "label": "Seeds-only compost bin:",
       "text": "the fertilizer ingredient filter has a new \"Seeds only\" button. With the filter adjusted, settlers take seeds straight to the compost bin. Without adjusting the filter, it doesn't get your whole harvest."
      },
      {
       "label": "25x and 50x XP bonuses:",
       "text": "the shop has two new multipliers, priced in proportion to the others, and two new hotkeys you can set in the controls."
      },
      {
       "label": "Shop slots per chest:",
       "text": "each chest now has a button to turn the bought slots on or off. When off, it stays at the default size. If the chest is too full to shrink, nothing changes and no item is lost."
      },
      {
       "label": "Cooling boxes with shop slots:",
       "text": "cooling boxes now get the bought slots and the same button. The filters in their window show only food."
      },
      {
       "label": "Featured item slot:",
       "text": "the item shown above a chest is now picked in its own slot, just left of the frame button in the chest window. Click while holding the item: it stays with you and sits there as a ghost item. With an empty hand, the click takes the item out of the slot."
      },
      {
       "label": "Seeds-only fertilizer:",
       "text": "the compost bin has a new recipe in the recipe list, with a seed icon, that uses only seeds. With it on the compost bin, settlers take seeds straight there."
      },
      {
       "label": "Cooking pot with \"Any recipe\":",
       "text": "the cooking pot has a new \"Any recipe\" entry in the settlers' recipe list. With it, settlers cook any cooking pot dish whose ingredients are in the settlement chests, switching between dishes. The \"do X times\", \"until X\" and \"forever\" modes work like on other recipes (with \"until X\", it counts for each dish). It doesn't show up at your own crafting station."
      },
      {
       "label": "Chest color button in the right place (Safe Haven QOL):",
       "text": "with Safe Haven QOL, the chest color button stays fixed right next to the rename button."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Improvements",
     "icon": "⚙️",
     "items": [
      {
       "label": "Realm Master useful from the start:",
       "text": "the minimum settler happiness is now 50, 60, 70, 80 and 100 at levels 1 to 5. Quality of life stops dropping from level 1 and starts rising at level 4."
      },
      {
       "label": "Range limits up to 500:",
       "text": "the Vein Miner block limit, crafting station range, quick stack radius, team XP radius and summon attack radius can now go up to 500 in the settings. Very high values can weigh on big worlds."
      },
      {
       "label": "Smoother slot scrolling:",
       "text": "in large chests and in the inventory, each mouse wheel click moves exactly one row of slots, never stopping halfway through a row. On a touchpad, scrolling adds up until it completes a row."
      },
      {
       "label": "Lighter on your computer:",
       "text": "the minion aura and the icon above chests cost less every frame, the chest window no longer stays in memory after you close it, and settlers decide faster which station to store their harvest in."
      },
      {
       "label": "No item is ever lost:",
       "text": "if the inventory slot limit is lowered in the settings, items in the rows that would disappear move to empty spaces. If there is no room, the inventory keeps the size it needs to hold everything."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🔧",
     "items": [
      {
       "label": "Crafting Station Range no longer goes back to 15:",
       "text": "the range bought in the shop went back to normal every time the game restarted in single player (and for whoever hosts the world). Now it stays saved in the world."
      },
      {
       "label": "Status tab texts no longer spill out of their card:",
       "text": "bonuses with a long name or description (like Necromancy's) cut the name short and ran over the card below. Now, when they don't fit side by side, the name goes on top and the value below, and the card grows to fit everything."
      },
      {
       "label": "Vein Miner follows the settings:",
       "text": "ore ignored the block limit, and advanced mode stopped at 20 blocks and 3 tiles apart, whatever value you chose. Now mining goes up to the configured number in every mode. Note: at the default of 20, bigger veins now stop at 20 blocks."
      },
      {
       "label": "Settings that did nothing:",
       "text": "turning off Rich Administration now removes the settler XP bonus, and turning off Rich Administration or Incursion Specialist takes those passives off the list. An XP multiplier removed from the settings is unavailable in the shop."
      },
      {
       "label": "Chest slot command:",
       "text": "the admin command now follows the slot limit and step from the settings, and its messages show the numbers from the settings."
      },
      {
       "label": "Minion aura:",
       "text": "the aura now shows on every minion, including human-shaped ones, gold for permanent and white for temporary."
      },
      {
       "label": "Realm Master:",
       "text": "settlers no longer walk in a choppy way because of the happiness floor, and Leadership Aura now works the same on screen and in the game."
      },
      {
       "label": "Master Gourmet:",
       "text": "now eats from the Lunchbox, starting at the first slot, and only then looks in the inventory. Food that harms you, like raw meat and raw eggs, is skipped."
      },
      {
       "label": "Game console text:",
       "text": "chat messages no longer show strange codes, and accents show up correctly."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.3",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 3,
  "pt": {
   "title": "🌟 Atualização 4.3 - RPG Skills 🌟",
   "intro": "A 4.3 traz a aba Classes de cara nova, com tudo o que cada nível dá à vista, e corrige os aliados da Necromancia que continuavam criando inimigos para o seu lado.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Aba Classes nova, no estilo grimório:",
       "text": "as classes agora ficam separadas por categoria (Combate, Sobrevivência, Movimento, Utilidade e Necromancia), cada uma mostrando quantos pontos você já gastou nela. Cada classe aparece como uma carta com ícone, nome e os pontos já colocados."
      },
      {
       "label": "Veja o que cada nível dá:",
       "text": "ao escolher uma classe, o painel ao lado mostra o bônus de todos os níveis de uma vez, do 1 ao 5, e o que cada nível desbloqueia. Os níveis que você já tem ficam em dourado e o próximo fica em destaque."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🔧",
     "items": [
      {
       "label": "Aliados da Necromancia não criam mais inimigos:",
       "text": "o Protetor do Mal invocado pelo ritual continuava abrindo portais que soltavam inimigos contra você. O mesmo valia para outros aliados que lançam criaturas ou deixam algo para trás (como os soldadinhos de brinquedo, os goblins do sobretudo e a Fênix, que deixava um ovo ao morrer). Agora seus aliados lutam com todos os ataques normais, mas não trazem mais inimigos para a luta. Os inimigos que você ou seus aliados derrotam continuam se comportando como sempre."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.3 - RPG Skills 🌟",
   "intro": "4.3 brings a brand-new Classes tab, with everything each level gives in plain sight, and fixes Necromancy allies that kept creating enemies against you.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "New Classes tab, grimoire style:",
       "text": "classes are now split by category (Combat, Survival, Movement, Utility and Necromancy), each showing how many points you have spent in it. Every class shows up as a card with its icon, name and the points already placed."
      },
      {
       "label": "See what each level gives:",
       "text": "when you pick a class, the side panel shows the bonus of every level at once, from 1 to 5, plus what each level unlocks. Levels you already have are gold and the next one is highlighted."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🔧",
     "items": [
      {
       "label": "Necromancy allies no longer create enemies:",
       "text": "an Evil's Protector summoned by the ritual kept opening portals that released enemies against you. The same happened with other allies that launch creatures or leave something behind (like the toy soldiers, the trenchcoat goblins and the Phoenix, which left an egg when it died). Now your allies fight with all their usual attacks, but no longer bring enemies into the fight. Enemies that you or your allies defeat still behave as always."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.2",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 5,
  "pt": {
   "title": "🌟 Atualização 4.2 - RPG Skills 🌟",
   "intro": "A 4.2 reformula o Mestre do Loot, fecha um jeito de duplicar itens e conserta o stack dos baús grandes na hora de organizar e a janela do RPG Skills que às vezes não abria.",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Mestre do Loot reformulado:",
       "text": "o loot agora vem no máximo em dobro (2x), em vez de chegar a 5x. A chance de dobrar sobe 20% por nível: 20%, 40%, 60%, 80% e 100% no nível 5. Vale para inimigos, mineração, pesca, colheita e criação."
      },
      {
       "label": "Artesão Econômico:",
       "text": "no nível 5 do Mestre do Loot, criar itens tem 50% de chance de não gastar os ingredientes."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🔧",
     "items": [
      {
       "label": "Colocar e quebrar não duplica mais:",
       "text": "com o Mestre do Loot, alguns objetos e pisos (como o baú de madeira) voltavam multiplicados ao serem colocados e quebrados de novo. Agora o que você coloca volta sempre na mesma quantidade."
      },
      {
       "label": "Baús grandes organizam no stack do mundo:",
       "text": "em baús com muitos slots, o botão de organizar ordenava os itens mas deixava cada pilha separada, sem juntar até o limite do stack comprado na Loja (por exemplo, 5x). Agora os itens iguais se juntam em pilhas cheias, como nos baús menores."
      },
      {
       "label": "Janela do RPG Skills abre sempre:",
       "text": "em alguns casos, depois de um tempo de jogo, a janela não abria mais nem pelo atalho nem pelo botão, por causa de um erro ao montar a aba Loja. Agora ela abre normalmente."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.2 - RPG Skills 🌟",
   "intro": "4.2 reworks the Loot Master, closes a way to duplicate items, and fixes the stack in large chests when sorting and the RPG Skills window that sometimes did not open.",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "Loot Master reworked:",
       "text": "loot now comes at most doubled (2x) instead of reaching 5x. The chance to double goes up 20% per level: 20%, 40%, 60%, 80% and 100% at level 5. It applies to enemies, mining, fishing, harvesting and crafting."
      },
      {
       "label": "Thrifty Artisan:",
       "text": "at Loot Master level 5, crafting has a 50% chance to not use up the ingredients."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🔧",
     "items": [
      {
       "label": "Placing and breaking no longer duplicates:",
       "text": "with the Loot Master, some objects and floors (like the wooden chest) came back multiplied when placed and broken again. Now whatever you place always comes back in the same amount."
      },
      {
       "label": "Large chests sort to the world stack:",
       "text": "in chests with many slots, the sort button ordered the items but left each stack apart, without filling up to the stack limit bought in the Shop (for example, 5x). Now matching items join into full stacks, just like in smaller chests."
      },
      {
       "label": "The RPG Skills window always opens:",
       "text": "in some cases, after a while in game, the window would no longer open from the hotkey or the button, because of an error while building the Shop tab. Now it opens normally."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.1",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 28,
  "pt": {
   "title": "🌟 Atualização 4.1 - RPG Skills 🌟",
   "intro": "A 4.1 traz ícones em cima dos baús, um painel de XP e uma aba Status novos, mais mapa descoberto pelas classes, o alcance das estações de criação na Loja, deixa os preços da Loja mais justos, conserta o atalho da janela do RPG Skills, deixa os nomes da Necromancia legíveis, traz um botão novo no inventário e reorganiza o filtro do baú.",
   "sections": [
    {
     "heading": "Ícone em cima do baú",
     "icon": "📦",
     "items": [
      {
       "label": "Saiba o que tem em cada baú sem abrir:",
       "text": "ao chegar perto, um ícone aparece em cima do baú. Na janela do baú, dois botões novos no topo, ao lado dos de organizar, escolhem o ícone e o estilo."
      },
      {
       "label": "Escolha o ícone:",
       "text": "clique no botão segurando um item para usar aquele item. Com a mão vazia, o botão alterna entre \"automático\" (mostra o item que mais tem dentro do baú e se atualiza sozinho) e \"nenhum\"."
      },
      {
       "label": "Quatro estilos, cada um com sua animação:",
       "text": "Bolha (surge com um pulinho), Placa de madeira (presa na tampa, cresce e balança), Brasão RPG (roxo e dourado, pulsa de leve) e Só o ícone (o item flutua sozinho, sem fundo nem sombra). Cada baú escolhe o seu."
      },
      {
       "label": "Baús lado a lado:",
       "text": "cada ícone cabe na largura do próprio baú, então baús vizinhos não cobrem o ícone um do outro."
      },
      {
       "label": "Para todo mundo:",
       "text": "o ícone fica salvo no baú e todos os jogadores do mundo veem. Quem já usava os rótulos de baú do Safe Haven ganha os mesmos ícones aqui automaticamente, e o rótulo do Safe Haven fica desligado para não aparecerem dois."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "Painel de XP novo",
     "icon": "📊",
     "items": [
      {
       "label": "Barra de verdade:",
       "text": "o painel acima do inventário agora tem um selo com o seu nível e uma barra que enche com o XP, com os números e a porcentagem dentro dela."
      },
      {
       "label": "Bônus de XP à vista:",
       "text": "com o bônus de XP comprado na Loja, aparece ao lado da barra o multiplicador e o tempo que falta."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Aba Status reorganizada",
     "icon": "📜",
     "items": [
      {
       "label": "Ficha do personagem no topo:",
       "text": "nível, barra de XP e pontos para gastar num cartão só."
      },
      {
       "label": "Selos do que está ativo:",
       "text": "bônus de XP, XP em equipe, qualidade da vila e lacaios em campo aparecem em selos coloridos logo abaixo. O tempo do bônus de XP conta sozinho com a janela aberta e o selo aparece assim que você compra."
      },
      {
       "label": "Bônus separados por tipo:",
       "text": "em vez de uma lista enorme, os bônus aparecem em cartões: Combate, Sobrevivência, Efeitos nos inimigos, Movimento, Misticismo e invocações, Coleta e utilidades."
      },
      {
       "label": "Habilidades e o seu mundo:",
       "text": "embaixo, as habilidades e passivas que você já tem e um resumo do que o mundo comprou na Loja (stack, slots dos baús e alcance das estações)."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "Mais mapa descoberto",
     "icon": "🗺️",
     "items": [
      {
       "label": "Mestre das Cavernas:",
       "text": "além da descoberta maior que já dava, agora cada ponto na classe revela mais 6 blocos do mapa em volta nas cavernas (até 85 blocos com a classe completa)."
      },
      {
       "label": "Mestre da Construção:",
       "text": "o bônus \"Biomas visíveis no mapa\" agora também revela mais mapa na superfície: 6 blocos a mais por ponto na classe."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Alcance das estações na Loja",
     "icon": "🔨",
     "items": [
      {
       "label": "Baús mais longe:",
       "text": "a Loja ganhou o cartão \"Alcance das Estações\". Com \"usar armazenamento próximo\" ligado, as estações de criação e a de melhoria passam a usar baús mais distantes. O jogo usa 15 blocos; cada compra soma 5 blocos, até 50."
      },
      {
       "label": "Vale para o mundo todo:",
       "text": "a compra é do mundo, para todos os jogadores, e fica salva nele. O primeiro nível custa 2.000 moedas e cada um seguinte custa 2.000 a mais."
      },
      {
       "label": "Sempre certo no multijogador:",
       "text": "quem entra num servidor só usa o alcance comprado depois de receber o valor do servidor, então a estação nunca mostra uma receita que não daria para criar."
      },
      {
       "label": "Do seu jeito:",
       "text": "custo, blocos por compra e alcance máximo (até 100) podem ser mudados no painel de configuração. Administradores podem voltar o alcance ao do jogo; as moedas não são devolvidas."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Preços da Loja mais justos",
     "icon": "⚖️",
     "items": [
      {
       "label": "Bônus de XP:",
       "text": "o preço agora sobe devagar com o seu nível e tem limite. Antes, no nível 100 o bônus de 10x custava 1 milhão de moedas; agora o 2x vai de 1.300 a no máximo 50.000 moedas, o 5x custa 2,5 vezes isso e o 10x, 5 vezes."
      },
      {
       "label": "Minerador Explosivo:",
       "text": "continua custando 100.000 moedas, mas pede bem menos material: 250 barras de cobre, de ferro e de ouro (antes 1.000) e 200 bastões de dinamite (antes 1.000)."
      },
      {
       "label": "Slots de baú:",
       "text": "cada nível agora encarece 2.500 moedas em vez de 5.000, então os últimos níveis ficam bem mais acessíveis. Quem nunca mexeu nesse valor na configuração recebe o novo automaticamente."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Filtro do baú na lateral",
     "icon": "🧰",
     "items": [
      {
       "label": "Ícones em coluna:",
       "text": "os ícones do filtro agora ficam numa coluna vertical, colada à esquerda dos slots do baú, em vez de um bloco à direita."
      },
      {
       "label": "Subcategorias só quando precisa:",
       "text": "ao clicar num grupo, o baú se abre para a esquerda e mostra as subcategorias numa coluna ao lado dos ícones, em vez de descer embaixo deles. Com \"Tudo\" selecionado, a coluna fecha e o baú volta ao tamanho compacto, sem espaço vazio."
      },
      {
       "label": "Nome do baú no topo:",
       "text": "o nome do baú ganhou uma linha só para ele, acima dos botões de organizar."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Botão novo no inventário",
     "icon": "🛡️",
     "items": [
      {
       "label": "Ícone próprio:",
       "text": "o botão que abre o RPG Skills no inventário trocou a logo do mod por um ícone próprio: duas espadas cruzadas com cabos roxos e uma estrela dourada."
      },
      {
       "label": "Do tamanho dos outros:",
       "text": "o botão agora tem o mesmo tamanho e a mesma moldura dos outros botões da barra."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🔧",
     "items": [
      {
       "label": "Atalho e botão voltam a abrir a janela:",
       "text": "depois de sair de um mundo e entrar de novo, às vezes a tecla de atalho e o botão do inventário paravam de abrir a janela do RPG Skills. Agora a janela sempre abre na partida atual."
      },
      {
       "label": "Nomes da Necromancia sem letreiro:",
       "text": "os nomes compridos de monstros no Grimório e nos slots do Ritual não ficam mais rolando aos pulos. Agora o nome fica parado: a letra diminui um pouco para caber e, se ainda for grande, ele aparece inteiro em duas linhas."
      },
      {
       "label": "Texto da configuração:",
       "text": "a opção do Safe Haven que desliga o que as classes do RPG Skills já dão ganhou nome traduzido no painel de configuração."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.1 - RPG Skills 🌟",
   "intro": "4.1 brings icons above chests, a new XP panel and Status tab, more map revealed by classes, crafting station range in the Shop, makes Shop prices fairer, fixes the RPG Skills window shortcut, makes Necromancy names readable, brings a new inventory button and reorganizes the chest filter.",
   "sections": [
    {
     "heading": "Icon above the chest",
     "icon": "📦",
     "items": [
      {
       "label": "Know what is in each chest without opening it:",
       "text": "when you get close, an icon shows up above the chest. In the chest window, two new buttons at the top, next to the sorting ones, pick the icon and the style."
      },
      {
       "label": "Pick the icon:",
       "text": "click the button while holding an item to use that item. With an empty hand, the button switches between \"automatic\" (shows the item there is most of in the chest and updates by itself) and \"none\"."
      },
      {
       "label": "Four styles, each with its own animation:",
       "text": "Bubble (pops in with a little bounce), Wooden sign (sits on the lid, grows and sways), RPG crest (purple and gold, gently pulses) and Icon only (the item floats by itself, with no background or shadow). Each chest picks its own."
      },
      {
       "label": "Chests side by side:",
       "text": "each icon fits within its own chest's width, so neighboring chests don't cover each other's icon."
      },
      {
       "label": "For everyone:",
       "text": "the icon is saved in the chest and every player in the world sees it. If you already used Safe Haven's chest labels, you get the same icons here automatically, and Safe Haven's label is turned off so you don't see two."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "New XP panel",
     "icon": "📊",
     "items": [
      {
       "label": "A real bar:",
       "text": "the panel above the inventory now has a badge with your level and a bar that fills with your XP, with the numbers and the percentage inside it."
      },
      {
       "label": "XP bonus in sight:",
       "text": "with the XP bonus bought in the Shop, the multiplier and the time left show up next to the bar."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Reorganized Status tab",
     "icon": "📜",
     "items": [
      {
       "label": "Character sheet on top:",
       "text": "level, XP bar and points to spend in a single card."
      },
      {
       "label": "Badges for what is active:",
       "text": "XP bonus, team XP, settlement quality and minions in the field show up in colored badges right below. The XP bonus time counts down by itself while the window is open, and the badge shows up as soon as you buy it."
      },
      {
       "label": "Bonuses split by type:",
       "text": "instead of one huge list, bonuses show up in cards: Combat, Survival, Effects on enemies, Movement, Mysticism and summons, Gathering and utility."
      },
      {
       "label": "Abilities and your world:",
       "text": "at the bottom, the abilities and passives you already have and a summary of what the world bought in the Shop (stack, chest slots and station range)."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "More of the map revealed",
     "icon": "🗺️",
     "items": [
      {
       "label": "Cavern Master:",
       "text": "on top of the bigger discovery it already gave, each point in the class now reveals 6 more tiles of the map around you in caves (up to 85 tiles with the class complete)."
      },
      {
       "label": "Construction Master:",
       "text": "the \"Biome map vision\" bonus now also reveals more of the map on the surface: 6 more tiles per point in the class."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Station range in the Shop",
     "icon": "🔨",
     "items": [
      {
       "label": "Chests farther away:",
       "text": "the Shop has a new \"Crafting Station Range\" card. With \"use nearby storage\" on, crafting stations and the upgrade station use chests farther away. The game uses 15 tiles; each purchase adds 5 tiles, up to 50."
      },
      {
       "label": "For the whole world:",
       "text": "the purchase belongs to the world, for every player, and is saved with it. The first level costs 2,000 coins and each next one costs 2,000 more."
      },
      {
       "label": "Always right in multiplayer:",
       "text": "when you join a server, the bought range only kicks in after the server sends it, so a station never shows a recipe you could not craft."
      },
      {
       "label": "Your way:",
       "text": "cost, tiles per purchase and maximum range (up to 100) can be changed in the config panel. Administrators can put the range back to the game's; coins are not refunded."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Fairer Shop prices",
     "icon": "⚖️",
     "items": [
      {
       "label": "XP Bonus:",
       "text": "the price now grows slowly with your level and has a cap. Before, the 10x bonus cost 1 million coins at level 100; now the 2x goes from 1,300 to at most 50,000 coins, the 5x costs 2.5 times that and the 10x costs 5 times that."
      },
      {
       "label": "Explosive Miner:",
       "text": "still costs 100,000 coins, but asks for far fewer materials: 250 copper, iron and gold bars (was 1,000) and 200 Dynamite Sticks (was 1,000)."
      },
      {
       "label": "Chest slots:",
       "text": "each level now gets 2,500 coins more expensive instead of 5,000, so the last levels are much more affordable. If you never changed this value in the config, you get the new one automatically."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Chest filter on the side",
     "icon": "🧰",
     "items": [
      {
       "label": "Icons in a column:",
       "text": "the filter icons now sit in a vertical column right to the left of the chest slots, instead of a block on the right."
      },
      {
       "label": "Subcategories only when needed:",
       "text": "clicking a group widens the chest to the left and shows its subcategories in a column next to the icons, instead of below them. With \"All items\" selected, the column closes and the chest goes back to its compact size, with no empty space."
      },
      {
       "label": "Chest name on top:",
       "text": "the chest name now has its own line, above the sorting buttons."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "New inventory button",
     "icon": "🛡️",
     "items": [
      {
       "label": "Its own icon:",
       "text": "the inventory button that opens RPG Skills swapped the mod logo for its own icon: two crossed swords with purple hilts and a golden star."
      },
      {
       "label": "Same size as the others:",
       "text": "the button now has the same size and frame as the other buttons on the bar."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🔧",
     "items": [
      {
       "label": "Shortcut and button open the window again:",
       "text": "after leaving a world and joining again, the shortcut key and the inventory button sometimes stopped opening the RPG Skills window. Now the window always opens in the current game."
      },
      {
       "label": "Necromancy names without the ticker:",
       "text": "long monster names in the Grimoire and the Ritual slots no longer jump around while scrolling. The name now stays still: the letters get a bit smaller to fit and, if it is still too long, it shows in full on two lines."
      },
      {
       "label": "Config text:",
       "text": "the Safe Haven option that turns off what RPG Skills classes already give now has a translated name in the config panel."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "4.0",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 37,
  "pt": {
   "title": "🌟 Atualização 4.0 - RPG Skills 🌟",
   "intro": "A 4.0 deixa o mod mais leve e traz um filtro de baú novo, organizado como o filtro de armazenamento dos colonos.",
   "sections": [
    {
     "heading": "Seus pontos ficam nas atualizações",
     "icon": "📌",
     "items": [
      {
       "label": "Sem reset de classes:",
       "text": "atualizar o RPG Skills não zera mais os pontos de classe. Nesta e nas próximas versões, pontos gastos, nível, XP e compras da Loja continuam como estavam, sem precisar distribuir de novo."
      },
      {
       "label": "Opção removida:",
       "text": "a opção \"Respec de classes nas atualizações\" saiu da configuração."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Filtro do baú novo",
     "icon": "🧰",
     "items": [
      {
       "label": "Mesmas categorias dos colonos:",
       "text": "o filtro dos baús com slots extras agora usa as categorias do próprio jogo, as mesmas do filtro de armazenamento dos colonos. Primeiro você escolhe o grupo (Equipamento, Materiais, Consumíveis, Objetos, Pisos...) e depois desce nas subcategorias, por exemplo Equipamento, Armas e Armas corpo a corpo."
      },
      {
       "label": "Ícones novos:",
       "text": "cada grupo ganhou um ícone colorido próprio, fácil de reconhecer de relance."
      },
      {
       "label": "Botão Voltar:",
       "text": "nas subcategorias, um botão leva de volta para a categoria de cima."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Loja nova",
     "icon": "🛒",
     "items": [
      {
       "label": "Cartões:",
       "text": "a aba Loja foi refeita em cartões separados (Bônus de XP, Stack do mundo, Slots de Baús e Minerador Explosivo), cada um com ícone, explicação do que a compra faz, situação atual e botões."
      },
      {
       "label": "Custos com ícones:",
       "text": "o preço aparece com os ícones dos itens do próprio jogo (moedas, barras e dinamite) e o valor ao lado. Passe o mouse no ícone para ver o nome do item."
      },
      {
       "label": "Stack do mundo explicado:",
       "text": "o cartão explica que a compra aumenta quantos itens cabem em cada slot neste mundo, para todos os jogadores (em 2x, um slot de 100 itens passa a guardar 200)."
      },
      {
       "label": "Slots de Baús explicado:",
       "text": "o cartão diz que a compra adiciona slots aos baús do mundo para todos e quantos slots cada compra dá."
      },
      {
       "label": "Expansão da vila:",
       "text": "cartão novo que expande a vila onde você está, sem precisar abrir a bandeira. Mostra o tamanho atual, o próximo e o custo com os ícones dos itens. Só o dono da vila pode expandir. O cartão se atualiza sozinho quando você entra ou sai de uma vila com a Loja aberta."
      },
      {
       "label": "Vilas maiores que o limite do jogo:",
       "text": "depois dos 7 níveis do jogo vêm mais 49, até 1.840x1.840 tiles. Cada nível extra pede moedas e um conjunto de materiais de fim de jogo que vai mudando (barras, gemas e essências), com valores que sobem a cada nível. Esses níveis também aparecem na bandeira da vila. Vilas muito grandes deixam o mundo mais pesado."
      },
      {
       "label": "Ícone do Bônus de XP:",
       "text": "o buff de XP ganhou um ícone próprio, um orbe verde com seta para cima."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Aliados da Necromancia com contorno",
     "icon": "💀",
     "items": [
      {
       "label": "Contorno roxo:",
       "text": "os aliados invocados pelo ritual ganharam um contorno roxo brilhante, fácil de diferenciar dos inimigos no meio da luta."
      },
      {
       "label": "Contorno dourado:",
       "text": "os aliados do Exército dos Mortos (a chance de 50% no nível 5, que viram aliados por 1 minuto) têm contorno dourado, para você saber quais vão sumir."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Espera da poção de vida",
     "icon": "🧪",
     "items": [
      {
       "label": "Sem espera por padrão:",
       "text": "dá para beber uma poção de vida atrás da outra, você e os colonos (a \"Fadiga de poção de vida\" do jogo não é mais aplicada)."
      },
      {
       "label": "Configurável:",
       "text": "na aba Funcionalidades da configuração, seção Poções, dá para mudar a espera do jogador e a dos colonos. -1 volta ao valor do jogo (30 segundos) e qualquer outro número vira a espera em segundos."
      },
      {
       "label": "Em servidor:",
       "text": "vale a configuração do servidor para todos os jogadores."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "Inventário e baús mais leves:",
       "text": "mexer em itens, juntar pilhas e abrir baús ficou mais rápido, principalmente com muitos itens."
      },
      {
       "label": "Colônias grandes:",
       "text": "os colonos pesam menos no servidor."
      },
      {
       "label": "Máquinas, plantações e armadilhas:",
       "text": "os bônus de Mestre das Máquinas, Mestre da Natureza e Mestre das Armadilhas custam menos para o jogo, mesmo em vilas muito grandes."
      },
      {
       "label": "Aliados da Necromancia:",
       "text": "os aliados do ritual pesam menos enquanto andam."
      },
      {
       "label": "Janela do RPG Skills em combate:",
       "text": "com a aba Necromancia aberta durante uma luta, a janela atualiza só o que mudou, sem refazer tudo várias vezes por segundo."
      },
      {
       "label": "Barra de XP:",
       "text": "a barra de XP na tela pesa menos a cada quadro."
      },
      {
       "label": "Combate mais leve:",
       "text": "jogadores e monstros com buffs (velocidade, dano, defesa) pesam menos para o jogo."
      },
      {
       "label": "Servidor com muitos jogadores:",
       "text": "o RPG Skills pesa menos no servidor para cada jogador conectado."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Correções",
     "icon": "🛠️",
     "items": [
      {
       "label": "Troca de idioma:",
       "text": "ao trocar o idioma do jogo, a aba Necromancia, os nomes dos monstros no Grimório e o painel Ritual mudam de idioma na hora. Antes, alguns textos ficavam no idioma antigo até reiniciar."
      },
      {
       "label": "Configuração que não salvava:",
       "text": "depois de jogar num mundo e voltar ao menu, parte do que você mudava na configuração do RPG Skills voltava ao valor antigo ao reiniciar o jogo. Agora tudo que é salvo fica salvo."
      },
      {
       "label": "Nomes longos na Necromancia:",
       "text": "nomes de monstro que não cabem no card ou no slot do Ritual andam como letreiro, em vez de ficarem cortados ou por cima da linha de baixo."
      },
      {
       "label": "Textos da configuração:",
       "text": "símbolos que apareciam como \"?\" (como a seta do Sono Acelerado e o traço de \"0-255\") foram trocados em todos os idiomas, e alguns textos foram corrigidos."
      },
      {
       "label": "Mensagens no seu idioma:",
       "text": "em servidor, os avisos do RPG Skills no chat (loja, mineração, reset, Necromancia) chegam no idioma do seu jogo, não no do servidor. Avisos da Necromancia que não apareciam no chat agora aparecem."
      },
      {
       "label": "Config do servidor:",
       "text": "ao entrar num servidor, o RPG Skills usa as regras dele (XP, classes, custos da loja, opções ligadas). Seu arquivo de configuração não muda, e ao sair tudo volta a ser como no seu jogo. Fogos de nível, botão do inventário e linha de status continuam do seu jeito."
      },
      {
       "label": "Mestre da Alquimia e poções de vida:",
       "text": "o bônus de duração de poções esticava a fadiga das poções de vida e de mana, fazendo o alquimista esperar mais para beber outra. Agora ele só vale para os efeitos bons das poções."
      },
      {
       "label": "Poções da Alquimia:",
       "text": "o bônus de duração vale só para quem bebeu. Antes, a duração extra podia passar para a mesma poção de outros jogadores."
      },
      {
       "label": "Pesca e colheita mais seguras:",
       "text": "se um bônus do RPG Skills der errado, a pesca e a colheita continuam funcionando normalmente."
      },
      {
       "label": "Trocar de mundo:",
       "text": "aliados da Necromancia e o modo desenvolvedor não passam mais de um mundo para o outro."
      },
      {
       "label": "Safe Haven 5.0:",
       "text": "o RPG Skills encontra o arquivo de configuração do Safe Haven na pasta nova dele e leva junto as suas opções do local antigo."
      },
      {
       "label": "Arquivos de configuração:",
       "text": "se o jogo fechar no meio da gravação, a configuração anterior fica inteira em vez de corrompida."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 4.0 - RPG Skills 🌟",
   "intro": "4.0 makes the mod lighter and brings a new chest filter, organized like the settlers' storage filter.",
   "sections": [
    {
     "heading": "Your points stay across updates",
     "icon": "📌",
     "items": [
      {
       "label": "No class reset:",
       "text": "updating RPG Skills no longer resets your class points. In this and future versions, spent points, level, XP and Shop purchases stay as they were, with no need to spend them again."
      },
      {
       "label": "Option removed:",
       "text": "the \"Class respec on updates\" option was removed from the config."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "New chest filter",
     "icon": "🧰",
     "items": [
      {
       "label": "Same categories as settlers:",
       "text": "the filter for chests with extra slots now uses the game's own categories, the same ones as the settlers' storage filter. First you pick a group (Equipment, Materials, Consumable, Objects, Tiles...) and then go down into its subcategories, for example Equipment, Weapons and Melee weapons."
      },
      {
       "label": "New icons:",
       "text": "each group has its own colored icon, easy to recognize at a glance."
      },
      {
       "label": "Back button:",
       "text": "inside subcategories, a button takes you back to the category above."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "New shop",
     "icon": "🛒",
     "items": [
      {
       "label": "Cards:",
       "text": "the Shop tab was rebuilt as separate cards (XP bonus, World stack, Chest slots and Explosive Miner), each with an icon, an explanation of what the purchase does, the current state and its buttons."
      },
      {
       "label": "Costs with icons:",
       "text": "prices show the game's own item icons (coins, bars and dynamite) with the amount next to them. Hover over an icon to see the item name."
      },
      {
       "label": "World stack explained:",
       "text": "the card explains that the purchase raises how many items fit in each slot in this world, for every player (at 2x, a 100-item slot holds 200)."
      },
      {
       "label": "Chest slots explained:",
       "text": "the card says the purchase adds slots to the world's chests for everyone and how many slots each purchase gives."
      },
      {
       "label": "Settlement expansion:",
       "text": "a new card that expands the settlement you are standing in, without opening the flag. It shows the current size, the next one and the cost with item icons. Only the settlement owner can expand it. The card updates by itself when you walk into or out of a settlement with the Shop open."
      },
      {
       "label": "Settlements bigger than the game limit:",
       "text": "after the game's 7 levels come 49 more, up to 1,840x1,840 tiles. Each extra level asks for coins and a rotating set of late-game materials (bars, gems and essences), with amounts that grow every level. These levels also show up on the settlement flag. Very large settlements make the world heavier to run."
      },
      {
       "label": "XP bonus icon:",
       "text": "the XP buff has its own icon, a green orb with an up arrow."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Outlined Necromancy allies",
     "icon": "💀",
     "items": [
      {
       "label": "Purple outline:",
       "text": "allies summoned by the ritual now have a glowing purple outline, easy to tell apart from enemies in the middle of a fight."
      },
      {
       "label": "Gold outline:",
       "text": "Army of the Dead allies (the 50% chance at level 5 that turns enemies into allies for 1 minute) have a gold outline, so you know which ones will disappear."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Health potion wait",
     "icon": "🧪",
     "items": [
      {
       "label": "No wait by default:",
       "text": "you and your settlers can drink health potions back to back (the game's \"Health potion fatigue\" is no longer applied)."
      },
      {
       "label": "Configurable:",
       "text": "in the config's Features tab, Potions section, you can change the wait for the player and for settlers. -1 goes back to the game value (30 seconds) and any other number becomes the wait in seconds."
      },
      {
       "label": "On a server:",
       "text": "the server's config applies to every player."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "Lighter inventory and chests:",
       "text": "moving items, merging stacks and opening chests is faster, especially with many items."
      },
      {
       "label": "Large colonies:",
       "text": "settlers weigh less on the server."
      },
      {
       "label": "Machines, crops and traps:",
       "text": "the Machine Master, Nature Master and Trap Master bonuses cost the game less, even in very large settlements."
      },
      {
       "label": "Necromancy allies:",
       "text": "ritual allies weigh less while moving."
      },
      {
       "label": "RPG Skills window in combat:",
       "text": "with the Necromancy tab open during a fight, the window only updates what changed instead of rebuilding everything several times per second."
      },
      {
       "label": "XP bar:",
       "text": "the on-screen XP bar costs less every frame."
      },
      {
       "label": "Lighter combat:",
       "text": "players and monsters with buffs (speed, damage, defense) cost the game less."
      },
      {
       "label": "Servers with many players:",
       "text": "RPG Skills weighs less on the server for each connected player."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Fixes",
     "icon": "🛠️",
     "items": [
      {
       "label": "Language change:",
       "text": "when you change the game language, the Necromancy tab, the monster names in the Grimoire and the Ritual panel switch language right away. Before, some texts stayed in the old language until a restart."
      },
      {
       "label": "Config that did not save:",
       "text": "after playing a world and going back to the menu, some of what you changed in the RPG Skills config went back to the old value when restarting the game. Now everything you save stays saved."
      },
      {
       "label": "Long names in Necromancy:",
       "text": "monster names that do not fit on the card or in a Ritual slot scroll like a marquee instead of being cut or overlapping the line below."
      },
      {
       "label": "Config texts:",
       "text": "symbols that showed up as \"?\" (like the Accelerated Sleep arrow and the dash in \"0-255\") were replaced in every language, and some texts were fixed."
      },
      {
       "label": "Messages in your language:",
       "text": "on a server, RPG Skills chat notices (shop, mining, reset, Necromancy) arrive in your game's language, not the server's. Necromancy notices that did not show up in chat now do."
      },
      {
       "label": "Server config:",
       "text": "when you join a server, RPG Skills uses its rules (XP, classes, shop costs, enabled options). Your config file does not change, and when you leave everything goes back to your own settings. Level-up fireworks, the inventory button and the status line stay the way you set them."
      },
      {
       "label": "Alchemy Master and health potions:",
       "text": "the potion duration bonus stretched health and mana potion fatigue, making alchemists wait longer to drink another one. Now it only applies to the good potion effects."
      },
      {
       "label": "Alchemy potions:",
       "text": "the duration bonus only applies to whoever drank it. Before, the extra duration could carry over to the same potion for other players."
      },
      {
       "label": "Safer fishing and harvesting:",
       "text": "if an RPG Skills bonus goes wrong, fishing and harvesting keep working normally."
      },
      {
       "label": "Switching worlds:",
       "text": "Necromancy allies and developer mode no longer carry over from one world to another."
      },
      {
       "label": "Safe Haven 5.0:",
       "text": "RPG Skills finds Safe Haven's config file in its new folder and brings your options over from the old location."
      },
      {
       "label": "Config files:",
       "text": "if the game closes in the middle of saving, the previous config stays intact instead of corrupted."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "3.9",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 19,
  "pt": {
   "title": "🌟 Atualização 3.9 - RPG Skills 🌟",
   "intro": "A 3.9 é uma atualização de correções. Ela deixa o multiplayer mais seguro, faz funcionar algumas passivas que estavam quebradas e acaba com a luz piscando da Ruína Sombria.",
   "sections": [
    {
     "heading": "Multiplayer mais seguro",
     "icon": "🔒",
     "items": [
      {
       "label": "Comandos de admin só para administradores:",
       "text": "em mundo hospedado (aberto para amigos), qualquer jogador conectado conseguia usar os comandos de admin do mod. Agora só o dono do mundo e os admins do servidor conseguem. Em singleplayer nada muda."
      },
      {
       "label": "Restaurar inventário só para administradores:",
       "text": "o <em>/rpgskills restore inventory</em> podia ser usado para duplicar itens. Ver a lista de backups continua liberado para todos."
      },
      {
       "label": "Reset de slots de baú e de stack só para administradores:",
       "text": "o reset vale para o mundo inteiro, então agora exige admin, mesmo com a loja liberada para todos."
      },
      {
       "label": "Sem respec de graça:",
       "text": "não dá mais para tirar pontos de classe sem pagar o respec."
      },
      {
       "label": "Servidor mais protegido:",
       "text": "um jogador mal-intencionado não consegue mais travar o servidor."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Correções",
     "icon": "🛠️",
     "items": [
      {
       "label": "Ruína Sombria sem pisca-pisca (Mestre das Cavernas):",
       "text": "a luz extra do Cinto Brilhante e do Fogo-Fátuo agora fica estável. Antes ela piscava várias vezes por segundo."
      },
      {
       "label": "Hemorragia Congelada:",
       "text": "a fusão agora dá o bônus de dano que prometia."
      },
      {
       "label": "Bônus de loot na colheita:",
       "text": "o bônus de loot ao colher frutas e sementes agora funciona."
      },
      {
       "label": "Desconto de expedição (Mestre dos Reinos):",
       "text": "o desconto da loja do assentamento agora vale também para as expedições."
      },
      {
       "label": "Necromancia em servidor dedicado:",
       "text": "a aba Necromancia e a barra Ritual agora mostram seus dados corretamente em servidor dedicado."
      },
      {
       "label": "Progresso de quem hospeda:",
       "text": "em singleplayer e para quem hospeda o mundo, o XP e o nível não voltam mais para um valor antigo."
      },
      {
       "label": "Restaurar inventário com 1 backup:",
       "text": "com só 1 backup configurado, o restore falhava e perdia esse backup."
      },
      {
       "label": "Slots de baú comprados:",
       "text": "se o limite de slots for reduzido na configuração, os slots que você comprou não se perdem mais. Eles voltam quando o limite sobe de novo."
      },
      {
       "label": "Compras na loja:",
       "text": "moedas e barras agora são cobradas do inventário do mesmo jeito que a loja do jogo cobra. Se algo der errado no meio da compra, você recebe tudo de volta, e o que não couber no inventário cai no chão."
      },
      {
       "label": "Buff de XP:",
       "text": "os multiplicadores à venda agora seguem a configuração do servidor (antes eram sempre 2x, 5x e 10x)."
      },
      {
       "label": "Sobrevivência Fatal e Espinhos:",
       "text": "agora funcionam de forma consistente em multiplayer."
      },
      {
       "label": "Safe Haven QOL:",
       "text": "com a regra \"1 perda por ciclo de estrago\" do RPG Skills ligada, a opção igual do Safe Haven é desligada, para as duas não valerem ao mesmo tempo."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Traduções",
     "icon": "🌍",
     "items": [
      {
       "label": "",
       "text": "Os textos de desbloqueio de algumas classes que apareciam em inglês agora estão traduzidos em alemão, espanhol, francês, italiano, japonês, holandês, polonês, russo e chinês."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Importante",
     "icon": "⚠️",
     "items": [
      {
       "label": "",
       "text": "Em multiplayer, o servidor e todos os jogadores precisam estar na versão 3.9."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Bom jogo! 🎮",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.9 - RPG Skills 🌟",
   "intro": "3.9 is a fixes update. It makes multiplayer safer, makes some broken passives work and stops the Dark Ruin light from flickering.",
   "sections": [
    {
     "heading": "Safer multiplayer",
     "icon": "🔒",
     "items": [
      {
       "label": "Admin commands for admins only:",
       "text": "in a hosted world (open to friends), any connected player could use the mod's admin commands. Now only the world owner and server admins can. Nothing changes in singleplayer."
      },
      {
       "label": "Inventory restore for admins only:",
       "text": "<em>/rpgskills restore inventory</em> could be used to duplicate items. Viewing the backup list is still open to everyone."
      },
      {
       "label": "Chest slot and stack reset for admins only:",
       "text": "the reset applies to the whole world, so it now requires admin, even when the shop is open to everyone."
      },
      {
       "label": "No free respec:",
       "text": "class points can no longer be removed without paying for the respec."
      },
      {
       "label": "Better protected server:",
       "text": "a malicious player can no longer freeze the server."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Fixes",
     "icon": "🛠️",
     "items": [
      {
       "label": "Dark Ruin no longer flickers (Cavern Master):",
       "text": "the extra light from the Shine Belt and the Will-o'-Wisp is now steady. It used to flicker several times per second."
      },
      {
       "label": "Frozen Hemorrhage:",
       "text": "the fusion now grants the damage bonus it promised."
      },
      {
       "label": "Harvest loot bonus:",
       "text": "the loot bonus when harvesting fruit and seeds now works."
      },
      {
       "label": "Expedition discount (Realm Master):",
       "text": "the settlement shop discount now also applies to expeditions."
      },
      {
       "label": "Necromancy on dedicated servers:",
       "text": "the Necromancy tab and the Ritual bar now show your data correctly on dedicated servers."
      },
      {
       "label": "Host progress:",
       "text": "in singleplayer and for whoever hosts the world, XP and level no longer jump back to an old value."
      },
      {
       "label": "Inventory restore with 1 backup:",
       "text": "with only 1 backup configured, restore failed and lost that backup."
      },
      {
       "label": "Bought chest slots:",
       "text": "if the slot limit is lowered in the config, the slots you bought are no longer lost. They come back when the limit is raised again."
      },
      {
       "label": "Shop purchases:",
       "text": "coins and bars are now charged from your inventory the same way the game's shop does it. If something goes wrong in the middle of a purchase, you get everything back, and whatever does not fit in your inventory drops on the ground."
      },
      {
       "label": "XP buff:",
       "text": "the multipliers for sale now follow the server's config (they used to always be 2x, 5x and 10x)."
      },
      {
       "label": "Fatal Survival and Thorns:",
       "text": "now work consistently in multiplayer."
      },
      {
       "label": "Safe Haven QOL:",
       "text": "with RPG Skills' \"one loss per spoil cycle\" rule on, Safe Haven's matching option is turned off so both do not apply at the same time."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Translations",
     "icon": "🌍",
     "items": [
      {
       "label": "",
       "text": "Unlock texts for some classes that showed up in English are now translated into German, Spanish, French, Italian, Japanese, Dutch, Polish, Russian and Chinese."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Important",
     "icon": "⚠️",
     "items": [
      {
       "label": "",
       "text": "In multiplayer, the server and every player must be on version 3.9."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Have fun! 🎮",
   "short": ""
  }
 },
 {
  "version": "3.8",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 1,
  "pt": {
   "title": "🌟 Atualização 3.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🛠️",
     "items": [
      {
       "label": "Escriba Imortal (Mestre Arcano) com o Safe Haven QOL:",
       "text": "a passiva agora também funciona com o Safe Haven: o pergaminho de encantamento não é mais consumido. Com o Safe Haven, o pergaminho abre a janela de encantamento múltiplo do Safe Haven, que gastava o pergaminho por conta própria e ignorava a passiva."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🛠️",
     "items": [
      {
       "label": "Immortal Scribe (Arcane Master) with Safe Haven QOL:",
       "text": "the passive now also works with Safe Haven: the enchant scroll is no longer consumed. With Safe Haven, the scroll opens Safe Haven's multi-enchant window, which spent the scroll on its own and ignored the passive."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "3.7",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 57,
  "pt": {
   "title": "🌟 Atualização 3.7 - RPG Skills 🌟",
   "intro": "A Necromancia agora é uma classe: o <strong>Mestre da Necromancia</strong>. A caçada de 150/300/500 vitórias acabou. Agora seus lacaios crescem lutando ao seu lado, até o nível 100, e podem receber <strong>Maestria</strong>.",
   "sections": [
    {
     "heading": "Mestre da Necromancia: o que cada nível libera",
     "icon": "💀",
     "items": [
      {
       "label": "Nível 1 - Despertar:",
       "text": "1 slot de ritual e os monstros comuns. Seus lacaios sobem de nível até o 100."
      },
      {
       "label": "Nível 2 - Legião:",
       "text": "2º slot de ritual, monstros <strong>elite</strong> e +25% de XP para os lacaios."
      },
      {
       "label": "Nível 3 - Elo Sombrio:",
       "text": "3º slot de ritual. Os lacaios recebem metade do seu bônus de dano de invocação. <strong>Bônus de grupo:</strong> 3 lacaios do mesmo monstro causam +50% de dano contra aquele monstro."
      },
      {
       "label": "Nível 4 - Soberano dos Chefes:",
       "text": "invoque <strong>1 chefe</strong> que você já derrotou como lacaio, com 40% do poder dele."
      },
      {
       "label": "Nível 5 - Exército dos Mortos:",
       "text": "cada inimigo que você ou seus lacaios derrotam tem 50% de chance de se levantar como servo por 1 minuto (até 3 ao mesmo tempo). Lacaios com Maestria recebem a <strong>Ascensão</strong>: +25% de dano."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Lacaios sobem de nível (1 a 100)",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "Para poder invocar um monstro é preciso derrotá-lo muitas vezes: <strong>300 vitórias</strong> para monstros comuns, <strong>150</strong> para elites e <strong>50</strong> para chefes. O card no Grimório mostra o progresso (ex.: 120/300) e o chat avisa quando ele é liberado."
      },
      {
       "label": "",
       "text": "O lacaio que derrota um inimigo ganha o XP inteiro. Os outros lacaios chamados ganham metade, inclusive quando quem derrota é você. Inimigos mais fortes dão mais XP."
      },
      {
       "label": "",
       "text": "Cada nível dá <strong>+1,5% de dano</strong> (+148,5% no nível 100)."
      },
      {
       "label": "",
       "text": "O chat avisa a cada 10 níveis, e o lacaio solta faíscas douradas quando sobe."
      },
      {
       "label": "",
       "text": "Trocar ou remover um lacaio não apaga o progresso dele: quando você invoca aquele monstro de novo, ele volta com o nível que tinha."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Maestria",
     "icon": "🌀",
     "items": [
      {
       "label": "",
       "text": "No nível 100 aparece o botão <strong>Maestria</strong> no slot do lacaio. Ao aplicar, ele volta para o nível 1 e ganha <strong>+10% de dano permanente</strong>."
      },
      {
       "label": "",
       "text": "Dá para aplicar até <strong>10 Maestrias</strong> no mesmo lacaio (+100% de dano permanente). Quanto mais Maestrias, mais forte ele fica."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Aba Necromancia redesenhada",
     "icon": "🗂️",
     "items": [
      {
       "label": "",
       "text": "Novo visual no estilo do Grimório: cabeçalho com o emblema da classe, nível (1 a 5), o poder atual e o próximo desbloqueio."
      },
      {
       "label": "",
       "text": "Cada slot de ritual virou uma <strong>ficha do lacaio</strong>: nível e Maestria, <strong>barra de XP</strong> com quanto falta para o próximo nível, <strong>dano por golpe</strong> (já com todos os bônus), o bônus total de dano e o tipo de ataque. Botões <strong>Chamar/Guardar</strong>, <strong>Remover</strong> e <strong>Maestria</strong> no próprio slot. O slot invocado fica com moldura roxa."
      },
      {
       "label": "",
       "text": "O Grimório mostra quantos monstros você já derrotou e, em cada card, o nível de classe exigido, as vitórias e o progresso guardado. Os textos não se sobrepõem mais."
      },
      {
       "label": "",
       "text": "Monstros que estavam sem imagem (Escorpião Gigante, Mago Esqueleto, Bruxa Velha, Golem e Morcego Ascendidos...) agora aparecem com o desenho do próprio monstro."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Barra Ritual (HUD) nova",
     "icon": "⌨️",
     "items": [
      {
       "label": "",
       "text": "Painel com a moldura dourada do mod. Lacaio invocado: moldura roxa brilhante. Lacaio descansando: moldura dourada. Slot vazio: moldura tracejada."
      },
      {
       "label": "",
       "text": "A tecla de cada slot aparece num selo no canto, e o nível do lacaio aparece embaixo."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Lacaios lutam como o monstro de verdade",
     "icon": "🏹",
     "items": [
      {
       "label": "",
       "text": "Cada lacaio agora usa a <strong>IA original do monstro</strong>, com os mesmos ataques, investidas, pulos, magias e habilidades que ele tem como inimigo. A diferença é que ele mira os inimigos perto de você em vez dos jogadores e, sem alvo, volta para o seu lado em vez de vagar pelo mapa."
      },
      {
       "label": "",
       "text": "Os <strong>projéteis e magias</strong> dos lacaios são <strong>teleguiados</strong>: perseguem o inimigo mais próximo até acertar."
      },
      {
       "label": "Foco:",
       "text": "os lacaios atacam o inimigo que você está acertando ou que está te atacando."
      },
      {
       "label": "Coleira:",
       "text": "eles só escolhem inimigos a até 12 tiles de você e, se perseguirem algo para longe demais, largam o alvo e voltam."
      },
      {
       "label": "Destravar:",
       "text": "lacaio preso no mesmo lugar por 10 segundos, longe de você e sem lutar, se teleporta para o seu lado com a animação do ritual."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Painel RPG SKILLS CONFIG redesenhado",
     "icon": "⚙️",
     "items": [
      {
       "label": "",
       "text": "As opções agora ficam em <strong>abas na lateral</strong> (Progressão e XP, Funcionalidades, Passivas, Classes, Economia e Loja, Qualidade de vida, Interface, Servidor e Compat.), com subtítulos dentro de cada aba. Nada de rolar uma lista gigante."
      },
      {
       "label": "",
       "text": "Opção diferente do padrão fica <strong>dourada</strong> e ganha o botão <strong>Padrão</strong>. Passe o mouse no valor para ver o padrão e a faixa permitida."
      },
      {
       "label": "",
       "text": "Mudança ainda não salva fica <strong>verde</strong>, a aba aberta fica amarela, a aba com mudança ganha um <strong>*</strong> e o botão mostra quantas faltam: <strong>Salvar (3)</strong>. <strong>Desfazer</strong> descarta tudo e <strong>Padrões da aba</strong> restaura a aba inteira."
      },
      {
       "label": "",
       "text": "Abas só de liga/desliga (Passivas, Classes) têm <strong>Ligar tudo</strong> e <strong>Desligar tudo</strong>. Números com faixa grande ganham os botões <strong>--</strong> e <strong>++</strong> (passo x10)."
      },
      {
       "label": "",
       "text": "A janela pode ser <strong>arrastada pelo título</strong> e <strong>abre onde você a deixou</strong> da última vez. Na primeira vez ela abre centralizada."
      },
      {
       "label": "",
       "text": "Fechar a janela sem salvar não perde as mudanças: elas continuam lá até você salvar ou desfazer."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Compatibilidade com o Safe Haven QOL",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "Jogando com os dois mods, o RPG Skills desliga no Safe Haven só o que dá de graça o que as classes ensinam. Assim as classes continuam valendo a pena:"
      },
      {
       "label": "",
       "text": "<strong>Dano 2x de armas de fogo</strong> (Mestre Atirador) e <strong>+2 invocações</strong> (Mestre Invocador)."
      },
      {
       "label": "",
       "text": "<strong>Botão \"3x\" das máquinas</strong> (Mestre das Máquinas) e <strong>Banco de Juros</strong> (moedas de graça todo dia atrapalhavam a loja e o Mestre da Riqueza)."
      },
      {
       "label": "",
       "text": "<strong>Fênix e Golem de Cinzas com 3x de drops</strong> (Mestre do Loot)."
      },
      {
       "label": "",
       "text": "<strong>+10 de felicidade por dividir quarto</strong> e <strong>colonos já no nível 20 de qualidade de vida</strong> (Mestre dos Reinos)."
      },
      {
       "label": "",
       "text": "<strong>Abelhas fertilizando plantações</strong> (Mestre da Natureza)."
      },
      {
       "label": "",
       "text": "<strong>40 slots de acessório</strong> e <strong>acessórios repetidos somando bônus</strong> (Mestre das Relíquias)."
      },
      {
       "label": "",
       "text": "<strong>Minério sempre brilhando no escuro</strong> (Mestre das Cavernas)."
      },
      {
       "label": "",
       "text": "Continuam desligados como antes: pilhas extras, mineração em veio, incinerador instantâneo e loot triplo de animais."
      },
      {
       "label": "",
       "text": "Todo o resto do Safe Haven continua funcionando normalmente (HUD, mapas, construção, baús, cores, plantas de construção etc.)."
      },
      {
       "label": "",
       "text": "Se o Safe Haven religar alguma dessas opções pelo menu dele durante o jogo, o RPG Skills desliga de novo em poucos segundos."
      },
      {
       "label": "",
       "text": "Dono de servidor: quem preferir manter tudo do Safe Haven pode desligar essa trava em <strong>compat.safeHavenBalanceLock=false</strong> na config do RPG Skills."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🛠️",
     "items": [
      {
       "label": "Compatibilidade com o Safe Haven QOL:",
       "text": "corrigido o travamento ao entrar no mundo (<em>NoSuchMethodError: addItemsDropRemaining</em>). O RPG Skills chamava uma versão antiga desse método do jogo, que mudou no Necesse 1.3.3, e o Safe Haven, ao ajustar os sets de equipamento, fazia o jogo passar por esse caminho."
      },
      {
       "label": "",
       "text": "Corrigidas outras 4 chamadas antigas do mesmo tipo, que podiam travar a <strong>Fusão Elemental</strong>, a caçada dos <strong>Cavelings</strong>, a <strong>bolsa de moedas</strong> do Mestre e a recuperação de construção."
      },
      {
       "label": "",
       "text": "Removido um gancho antigo do bônus de colheita do Mestre das Relíquias, que não fazia nada. O bônus continua funcionando normalmente."
      },
      {
       "label": "",
       "text": "Aba Necromancia: remover, invocar ou guardar um lacaio atualiza a aba na hora (antes só mudava ao reabrir), e o XP e as vitórias também aparecem enquanto ela está aberta."
      },
      {
       "label": "",
       "text": "Aba Necromancia: pedaços de outras telas não aparecem mais no meio da lista de monstros."
      },
      {
       "label": "",
       "text": "O Grimório não lista mais partes de chefes, monstros sem nome ou que não podem ser invocados."
      },
      {
       "label": "",
       "text": "Grimório revisado contra a lista de monstros do jogo. Voltaram monstros que sumiam por engano: <strong>Lançador de Limo com Pernas</strong>, <strong>Limo Fantasma</strong>, as três <strong>Bruxas Malignas</strong> (frasco, arco e espadão), o <strong>Goblin Suspeitosamente Alto</strong> e os goblins do capacete, peitoral e sapatos, e o <strong>Mímico</strong>."
      },
      {
       "label": "",
       "text": "Saíram do Grimório os monstros que só funcionam na água ou na lava (<strong>Tubarão</strong> e <strong>Flameling</strong>) e os chefes de vários corpos que ainda apareciam (Dragão de Cristal, Sábio e Grit)."
      },
      {
       "label": "",
       "text": "O <strong>Urso-pardo</strong> invocado não fica mais dormindo: ele nasce acordado e luta como o urso de verdade."
      },
      {
       "label": "",
       "text": "Daqui para frente, um teste automático compara o mod com o jogo instalado antes de cada versão, para pegar esse tipo de erro antes de chegar até vocês."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Progressão",
     "icon": "📈",
     "items": [
      {
       "label": "",
       "text": "Com a classe nova (34 classes × 5 pontos), o <strong>nível máximo passa de 165 para 170</strong>, para ainda ser possível completar todas as classes. Configurações que usavam o máximo antigo (165) passam para 170 automaticamente."
      },
      {
       "label": "",
       "text": "A passiva <strong>Mestre das Classes</strong> continua exigindo todas as classes no máximo, o que agora inclui o Mestre da Necromancia."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Compatibilidade",
     "icon": "✅",
     "items": [
      {
       "label": "",
       "text": "Seus saves continuam funcionando. As vitórias da 3.6 continuam no Grimório e os lacaios nos slots são mantidos. Um monstro que tinha 500 ou mais vitórias (Tier 3 da antiga caçada) começa no <strong>nível 15</strong>."
      },
      {
       "label": "",
       "text": "Para invocar, agora é preciso ter a classe Mestre da Necromancia. Slots acima do nível da sua classe ficam descansando, sem perder o lacaio."
      },
      {
       "label": "",
       "text": "Tudo traduzido para os 12 idiomas do mod."
      },
      {
       "label": "",
       "text": "Para administradores: <strong>/rpgskills necro setlevel <slot 1-3> <nível 1-100></strong> define o nível de um lacaio (útil para testes)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "Que seus lacaios cresçam fortes, necromante! 💀",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.7 - RPG Skills 🌟",
   "intro": "Necromancy is now a class: the <strong>Necromancy Master</strong>. The 150/300/500-victory hunt is gone. Now your minions grow by fighting at your side, up to level 100, and can receive <strong>Mastery</strong>.",
   "sections": [
    {
     "heading": "Necromancy Master: what each level unlocks",
     "icon": "💀",
     "items": [
      {
       "label": "Level 1 - Awakening:",
       "text": "1 ritual slot and common monsters. Your minions level up to 100."
      },
      {
       "label": "Level 2 - Legion:",
       "text": "2nd ritual slot, <strong>elite</strong> monsters and +25% minion XP."
      },
      {
       "label": "Level 3 - Shadow Link:",
       "text": "3rd ritual slot. Minions get half of your summon damage bonus. <strong>Group bonus:</strong> 3 minions of the same monster deal +50% damage against that monster."
      },
      {
       "label": "Level 4 - Lord of Bosses:",
       "text": "summon <strong>1 boss</strong> you have defeated as a minion, with 40% of its power."
      },
      {
       "label": "Level 5 - Army of the Dead:",
       "text": "every enemy you or your minions defeat has a 50% chance to rise as a servant for 1 minute (up to 3 at once). Minions with Mastery get <strong>Ascension</strong>: +25% damage."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Minions level up (1 to 100)",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "To summon a monster you need to defeat it many times: <strong>300 victories</strong> for common monsters, <strong>150</strong> for elites and <strong>50</strong> for bosses. The Grimoire card shows your progress (e.g. 120/300) and the chat lets you know when it unlocks."
      },
      {
       "label": "",
       "text": "The minion that defeats an enemy gets the full XP. The other summoned minions get half, including when you are the one who defeats it. Stronger enemies give more XP."
      },
      {
       "label": "",
       "text": "Each level gives <strong>+1.5% damage</strong> (+148.5% at level 100)."
      },
      {
       "label": "",
       "text": "The chat announces every 10 levels, and the minion gives off golden sparks when it levels up."
      },
      {
       "label": "",
       "text": "Replacing or removing a minion does not erase its progress: when you summon that monster again, it comes back at the level it had."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Mastery",
     "icon": "🌀",
     "items": [
      {
       "label": "",
       "text": "At level 100 a <strong>Mastery</strong> button appears on the minion's slot. Applying it sends the minion back to level 1 with <strong>+10% permanent damage</strong>."
      },
      {
       "label": "",
       "text": "You can apply up to <strong>10 Masteries</strong> to the same minion (+100% permanent damage). The more Masteries, the stronger it gets."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Redesigned Necromancy tab",
     "icon": "🗂️",
     "items": [
      {
       "label": "",
       "text": "New Grimoire-style look: a header with the class emblem, level (1 to 5), your current power and the next unlock."
      },
      {
       "label": "",
       "text": "Each ritual slot is now a <strong>minion sheet</strong>: level and Mastery, an <strong>XP bar</strong> with how much is left to the next level, <strong>damage per hit</strong> (with every bonus applied), the total damage bonus and the attack type. <strong>Summon/Rest</strong>, <strong>Dismiss</strong> and <strong>Mastery</strong> buttons right on the slot. The summoned slot gets a purple frame."
      },
      {
       "label": "",
       "text": "The Grimoire shows how many monsters you have defeated and, on each card, the required class level, victories and saved progress. Texts no longer overlap."
      },
      {
       "label": "",
       "text": "Monsters that had no picture (Giant Scorpion, Skeleton Mage, Crone, Ascended Golem and Bat...) now show the monster's own sprite."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "New Ritual bar (HUD)",
     "icon": "⌨️",
     "items": [
      {
       "label": "",
       "text": "A panel with the mod's golden frame. Summoned minion: glowing purple frame. Resting minion: golden frame. Empty slot: dashed frame."
      },
      {
       "label": "",
       "text": "Each slot's key is shown on a badge in the corner, and the minion's level below it."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Minions fight like the real monster",
     "icon": "🏹",
     "items": [
      {
       "label": "",
       "text": "Every minion now uses the <strong>monster's original AI</strong>, with the same attacks, charges, jumps, spells and abilities it has as an enemy. The difference is that it targets the enemies near you instead of players and, with no target, comes back to your side instead of wandering around the map."
      },
      {
       "label": "",
       "text": "Minion <strong>projectiles and spells</strong> are <strong>homing</strong>: they chase the nearest enemy until they hit."
      },
      {
       "label": "Focus:",
       "text": "minions attack the enemy you are hitting or the one attacking you."
      },
      {
       "label": "Leash:",
       "text": "they only pick enemies within 12 tiles of you and, if they chase something too far, they drop it and come back."
      },
      {
       "label": "Unstuck:",
       "text": "a minion stuck in the same place for 10 seconds, away from you and not fighting, teleports to your side with the ritual animation."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Redesigned RPG SKILLS CONFIG panel",
     "icon": "⚙️",
     "items": [
      {
       "label": "",
       "text": "Options now live in <strong>tabs on the side</strong> (Progression & XP, Features, Passives, Classes, Economy & Shop, Quality of life, Interface, Server & Compat.), with subtitles inside each tab. No more scrolling a giant list."
      },
      {
       "label": "",
       "text": "An option that differs from the default turns <strong>gold</strong> and gets a <strong>Default</strong> button. Hover the value to see the default and the allowed range."
      },
      {
       "label": "",
       "text": "Unsaved changes turn <strong>green</strong>, the open tab is yellow, a tab with changes gets a <strong>*</strong> and the button shows how many are left: <strong>Save (3)</strong>. <strong>Undo</strong> drops everything and <strong>Tab defaults</strong> restores the whole tab."
      },
      {
       "label": "",
       "text": "Toggle-only tabs (Passives, Classes) have <strong>All on</strong> and <strong>All off</strong>. Numbers with a large range get <strong>--</strong> and <strong>++</strong> buttons (x10 step)."
      },
      {
       "label": "",
       "text": "The window can be <strong>dragged by its title</strong> and <strong>opens where you left it</strong> last time. The first time it opens centered."
      },
      {
       "label": "",
       "text": "Closing the window without saving does not lose your changes: they stay until you save or undo."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Safe Haven QOL compatibility",
     "icon": "🤝",
     "items": [
      {
       "label": "",
       "text": "When you play with both mods, RPG Skills turns off in Safe Haven only what gives away for free what the classes teach, so the classes stay worth it:"
      },
      {
       "label": "",
       "text": "<strong>2x gun damage</strong> (Marksman Master) and <strong>+2 summons</strong> (Summon Master)."
      },
      {
       "label": "",
       "text": "The machines' <strong>\"3x\" button</strong> (Machine Master) and the <strong>Interest Bank</strong> (free coins every day broke the shop and the Wealth Master)."
      },
      {
       "label": "",
       "text": "<strong>Phoenix and Ash Golem 3x drops</strong> (Loot Master)."
      },
      {
       "label": "",
       "text": "<strong>+10 happiness for sharing a room</strong> and <strong>settlers starting at quality of life 20</strong> (Realm Master)."
      },
      {
       "label": "",
       "text": "<strong>Bees fertilizing crops</strong> (Nature Master)."
      },
      {
       "label": "",
       "text": "<strong>40 trinket slots</strong> and <strong>repeated trinkets stacking their bonus</strong> (Relic Master)."
      },
      {
       "label": "",
       "text": "<strong>Ore always glowing in the dark</strong> (Cavern Master)."
      },
      {
       "label": "",
       "text": "Still off as before: extra stack sizes, vein mining, instant incinerator and triple animal loot."
      },
      {
       "label": "",
       "text": "Everything else in Safe Haven keeps working normally (HUD, maps, building, chests, colors, blueprints and more)."
      },
      {
       "label": "",
       "text": "If Safe Haven turns one of these back on from its own menu during the game, RPG Skills turns it off again within a few seconds."
      },
      {
       "label": "",
       "text": "Server owners: if you prefer to keep every Safe Haven feature, set <strong>compat.safeHavenBalanceLock=false</strong> in the RPG Skills config."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🛠️",
     "items": [
      {
       "label": "Safe Haven QOL compatibility:",
       "text": "fixed the crash when joining a world (<em>NoSuchMethodError: addItemsDropRemaining</em>). RPG Skills called an old version of this game method, which changed in Necesse 1.3.3, and Safe Haven, by adjusting equipment sets, made the game go through that path."
      },
      {
       "label": "",
       "text": "Fixed 4 more old calls of the same kind that could crash <strong>Elemental Fusion</strong>, the <strong>Caveling</strong> hunt, the Master's <strong>coin pouch</strong> and construction recovery."
      },
      {
       "label": "",
       "text": "Removed an old hook for the Relic Master's harvest bonus that did nothing. The bonus keeps working normally."
      },
      {
       "label": "",
       "text": "Necromancy tab: dismissing, summoning or resting a minion updates the tab right away (before it only changed after reopening), and XP and victories also update while it is open."
      },
      {
       "label": "",
       "text": "Necromancy tab: pieces of other screens no longer show up in the middle of the monster list."
      },
      {
       "label": "",
       "text": "The Grimoire no longer lists boss parts, nameless monsters or monsters that cannot be summoned."
      },
      {
       "label": "",
       "text": "The Grimoire was checked against the game's monster list. Monsters that were hidden by mistake are back: <strong>Legged Slime Thrower</strong>, <strong>Ghost Slime</strong>, the three <strong>Evil Witches</strong> (flask, bow and greatsword), the <strong>Suspiciously Tall Goblin</strong> and the Helmet, Chestplate and Shoes Goblins, and the <strong>Mimic</strong>."
      },
      {
       "label": "",
       "text": "Monsters that only work in water or lava (<strong>Shark</strong> and <strong>Flameling</strong>) and multi-body bosses that still showed up (Crystal Dragon, Sage and Grit) were removed from the Grimoire."
      },
      {
       "label": "",
       "text": "A summoned <strong>Grizzly Bear</strong> no longer stays asleep: it spawns awake and fights like the real bear."
      },
      {
       "label": "",
       "text": "From now on, an automatic test checks the mod against the installed game before every version, to catch this kind of error before it reaches you."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Progression",
     "icon": "📈",
     "items": [
      {
       "label": "",
       "text": "With the new class (34 classes × 5 points), the <strong>max level goes from 165 to 170</strong>, so it is still possible to complete every class. Configs that used the old max (165) move to 170 automatically."
      },
      {
       "label": "",
       "text": "The <strong>Master of Classes</strong> passive still requires every class maxed, which now includes the Necromancy Master."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Compatibility",
     "icon": "✅",
     "items": [
      {
       "label": "",
       "text": "Your saves keep working. Victories from 3.6 stay in the Grimoire and minions in the slots are kept. A monster that had 500 or more victories (Tier 3 of the old hunt) starts at <strong>level 15</strong>."
      },
      {
       "label": "",
       "text": "Summoning now requires the Necromancy Master class. Slots above your class level rest without losing the minion."
      },
      {
       "label": "",
       "text": "Everything translated into the mod's 12 languages."
      },
      {
       "label": "",
       "text": "For admins: <strong>/rpgskills necro setlevel <slot 1-3> <level 1-100></strong> sets a minion's level (useful for testing)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "May your minions grow strong, necromancer! 💀",
   "short": ""
  }
 },
 {
  "version": "3.6",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 23,
  "pt": {
   "title": "🌟 Atualização 3.6 - RPG Skills 🌟",
   "intro": "A grande novidade desta versão é a <strong>Necromancia</strong>: derrote monstros para dominá-los e transforme-os em aliados que lutam ao seu lado.",
   "sections": [
    {
     "heading": "Necromancia: como funciona",
     "icon": "💀",
     "items": [
      {
       "label": "1. Cace monstros.",
       "text": "Cada monstro que você derrota conta uma vitória para aquele tipo de monstro. Vale para tudo que tenta te matar: monstros comuns de cada bioma, elites e chefes."
      },
      {
       "label": "2. Suba de nível na caçada.",
       "text": "Com vitórias suficientes, o monstro sobe de <strong>Tier</strong> (de 0/3 até 3/3). Cada Tier libera <strong>1 aliado</strong> daquele monstro."
      },
      {
       "label": "3. Invoque seu aliado.",
       "text": "Abra o Grimório, vá na aba <strong>Necromancia</strong> e clique em <strong>Invocar</strong> no monstro que você quer."
      },
      {
       "label": "",
       "text": "Quando um monstro sobe de Tier, uma mensagem no chat avisa. Se a invocação não puder ser feita, o chat explica o motivo (vitórias insuficientes, slots cheios...)."
      },
      {
       "label": "4. Lute junto.",
       "text": "O aliado te segue e ataca os inimigos como uma invocação. Ele é <strong>imortal</strong> e os inimigos o ignoram."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Quantas vitórias são precisas",
     "icon": "📊",
     "items": [
      {
       "label": "Monstros comuns:",
       "text": "150 / 300 / 500 vitórias."
      },
      {
       "label": "Monstros elite (mais fortes):",
       "text": "300 / 600 / 1000 vitórias."
      },
      {
       "label": "Chefes:",
       "text": "50 / 100 / 150 vitórias. Os chefes já contam vitórias, mas ainda não podem ser invocados: eles chegam como <strong>miniaturas</strong> numa próxima atualização."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Seus 3 aliados de ritual",
     "icon": "🔮",
     "items": [
      {
       "label": "",
       "text": "Você pode ter até <strong>3 aliados de ritual</strong> ao mesmo tempo. Eles <strong>não ocupam</strong> os espaços das suas invocações normais: dá para usar os dois juntos."
      },
      {
       "label": "",
       "text": "Os aliados ficam com você até você removê-los e voltam sozinhos quando você entra no mundo de novo."
      },
      {
       "label": "",
       "text": "Eles causam o <strong>dano de verdade</strong> daquele monstro e andam na mesma velocidade das invocações do jogo, atravessando portas como elas."
      },
      {
       "label": "Bônus de grupo:",
       "text": "com os 3 aliados do mesmo monstro e esse monstro no Tier 3/3, você causa <strong>o dobro de dano (+100%)</strong> contra aquele tipo de monstro."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Barra de ritual e teclas de atalho",
     "icon": "⌨️",
     "items": [
      {
       "label": "",
       "text": "No lado direito da tela aparece a barra <strong>Ritual</strong> com seus 3 aliados. Slot destacado = aliado invocado. Slot normal = aliado descansando."
      },
      {
       "label": "",
       "text": "Cada slot tem sua própria tecla. Escolha as teclas em <strong>Configurações > Controles</strong> (procure por \"Aliado de ritual\"). Também dá para clicar no slot."
      },
      {
       "label": "",
       "text": "Apertar a tecla <strong>chama</strong> o aliado: você conjura um círculo mágico roxo e verde e ele surge numa explosão de energia. Apertar de novo <strong>guarda</strong> o aliado, que se desfaz numa névoa sombria. Os outros jogadores também veem os efeitos."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Aba Necromancia organizada",
     "icon": "🗂️",
     "items": [
      {
       "label": "",
       "text": "Os monstros aparecem em cartões com ícone, vitórias e progresso, separados por <strong>bioma</strong> na ordem em que você os encontra no jogo (Floresta, Ninho de aranhas, Cripta de vampiros, Planícies, Neve, Pântano, Deserto, Masmorra, Templo...)."
      },
      {
       "label": "",
       "text": "Filtros rápidos: <strong>Todos</strong>, <strong>Comum</strong>, <strong>Elite</strong> e <strong>Chefe</strong>."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Correções",
     "icon": "🛠️",
     "items": [
      {
       "label": "XP em time:",
       "text": "jogando junto com amigos do mesmo time, o XP agora é <strong>dividido</strong> entre vocês. Antes, cada um recebia o valor inteiro, e jogar em dupla dava o dobro de XP de jogar sozinho."
      },
      {
       "label": "Tela de Controles:",
       "text": "abrir Configurações > Controles não enche mais o arquivo de log de erros. Atalhos do mod sem tecla agora aparecem como \"NOT SET\", igual aos do jogo."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "✅",
     "items": [
      {
       "label": "",
       "text": "Seus saves continuam funcionando: a Necromancia começa do zero e nada do seu progresso atual muda."
      },
      {
       "label": "",
       "text": "Os aliados nunca ficam gravados no mundo. Se você remover o mod, nenhum monstro fica solto."
      },
      {
       "label": "",
       "text": "Tudo traduzido para os 12 idiomas do mod."
      },
      {
       "label": "",
       "text": "Para administradores: <strong>/rpgskills necro setkills <monstro> <vitórias></strong> define as vitórias de um monstro (útil para testes)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "Boa caçada, necromante! 💀",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.6 - RPG Skills 🌟",
   "intro": "The big news in this version is <strong>Necromancy</strong>: defeat monsters to master them and turn them into allies that fight by your side.",
   "sections": [
    {
     "heading": "Necromancy: how it works",
     "icon": "💀",
     "items": [
      {
       "label": "1. Hunt monsters.",
       "text": "Every monster you defeat counts one victory for that kind of monster. It works for everything that tries to kill you: common monsters of every biome, elites and bosses."
      },
      {
       "label": "2. Level up your hunt.",
       "text": "With enough victories, the monster goes up a <strong>Tier</strong> (from 0/3 to 3/3). Each Tier unlocks <strong>1 ally</strong> of that monster."
      },
      {
       "label": "3. Summon your ally.",
       "text": "Open the Grimoire, go to the <strong>Necromancy</strong> tab and click <strong>Invoke</strong> on the monster you want."
      },
      {
       "label": "",
       "text": "When a monster goes up a Tier, a chat message lets you know. If an ally cannot be summoned, the chat explains why (not enough victories, slots full...)."
      },
      {
       "label": "4. Fight together.",
       "text": "The ally follows you and attacks enemies like a summon. It is <strong>immortal</strong> and enemies ignore it."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "How many victories you need",
     "icon": "📊",
     "items": [
      {
       "label": "Common monsters:",
       "text": "150 / 300 / 500 victories."
      },
      {
       "label": "Elite monsters (stronger ones):",
       "text": "300 / 600 / 1000 victories."
      },
      {
       "label": "Bosses:",
       "text": "50 / 100 / 150 victories. Bosses already count victories but can't be summoned yet: they will arrive as <strong>miniatures</strong> in a future update."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Your 3 ritual allies",
     "icon": "🔮",
     "items": [
      {
       "label": "",
       "text": "You can have up to <strong>3 ritual allies</strong> at the same time. They <strong>don't use</strong> your regular summon slots: you can use both together."
      },
      {
       "label": "",
       "text": "Allies stay with you until you remove them and come back on their own when you join the world again."
      },
      {
       "label": "",
       "text": "They deal the <strong>real damage</strong> of that monster and move at the same speed as the game's summons, walking through doors like them."
      },
      {
       "label": "Group bonus:",
       "text": "with all 3 allies of the same monster and that monster at Tier 3/3, you deal <strong>double damage (+100%)</strong> against that kind of monster."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Ritual bar and hotkeys",
     "icon": "⌨️",
     "items": [
      {
       "label": "",
       "text": "On the right side of the screen you'll see the <strong>Ritual</strong> bar with your 3 allies. Highlighted slot = ally summoned. Normal slot = ally resting."
      },
      {
       "label": "",
       "text": "Each slot has its own key. Pick them in <strong>Settings > Controls</strong> (look for \"Ritual ally\"). You can also click the slot."
      },
      {
       "label": "",
       "text": "Pressing the key <strong>calls</strong> the ally: you cast a purple and green magic circle and it bursts into the world in a flash of energy. Press again to <strong>put it away</strong>, and it fades into a dark mist. Other players see the effects too."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "An organized Necromancy tab",
     "icon": "🗂️",
     "items": [
      {
       "label": "",
       "text": "Monsters show up as cards with icon, victories and progress, grouped by <strong>biome</strong> in the order you meet them in the game (Forest, Spider nest, Vampire crypt, Plains, Snow, Swamp, Desert, Dungeon, Temple...)."
      },
      {
       "label": "",
       "text": "Quick filters: <strong>All</strong>, <strong>Common</strong>, <strong>Elite</strong> and <strong>Boss</strong>."
      }
     ],
     "cat": "necromancia"
    },
    {
     "heading": "Fixes",
     "icon": "🛠️",
     "items": [
      {
       "label": "Team XP:",
       "text": "when playing with friends on the same team, XP is now <strong>split</strong> between you. Before, each player got the full amount, so playing as a pair gave double the XP of playing solo."
      },
      {
       "label": "Controls screen:",
       "text": "opening Settings > Controls no longer floods the log file with errors. Mod hotkeys without a key now show as \"NOT SET\", like the game's."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "✅",
     "items": [
      {
       "label": "",
       "text": "Your saves keep working: Necromancy starts from zero and none of your current progress changes."
      },
      {
       "label": "",
       "text": "Allies are never saved in the world. If you remove the mod, no monsters are left behind."
      },
      {
       "label": "",
       "text": "Everything translated into the mod's 12 languages."
      },
      {
       "label": "",
       "text": "For admins: <strong>/rpgskills necro setkills <monster> <victories></strong> sets a monster's victories (handy for testing)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "Happy hunting, necromancer! 💀",
   "short": ""
  }
 },
 {
  "version": "3.5",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 7,
  "pt": {
   "title": "🌟 Atualização 3.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "<strong>Compartilhamento de XP em time</strong>: corrigido o XP que não era dividido mesmo com a opção ativada. O primeiro time criado no servidor (o mais comum entre amigos) era tratado como \"sem time\" e ficava de fora. Agora qualquer time compartilha XP de combate e de settlement com os colegas próximos, como configurado."
      },
      {
       "label": "",
       "text": "<strong>Cinto brilhante</strong>: o mod deixou de deixar o cinto mais brilhante para todo mundo só por estar instalado. Sem a passiva <strong>Ruína da Escuridão</strong> (Mestre das Cavernas), a luz é exatamente a do jogo."
      },
      {
       "label": "",
       "text": "<strong>Lanterna de fogo-fátuo</strong>: corrigida a luz instável quando equipada. O reforço da Ruína da Escuridão era aplicado de forma irregular na posição do personagem e \"brigava\" com a luz do fogo-fátuo. Agora o reforço acompanha o próprio fogo-fátuo, na mesma cor dele."
      },
      {
       "label": "",
       "text": "Backups de inventário: dois backups criados ao mesmo tempo não se sobrescrevem mais, e o \"mais recente\" usado em <strong>/restore inventory</strong> é sempre o último salvo."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Melhorias",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Reforço de luz mais leve e estável: a <strong>Ruína da Escuridão</strong> agora reforça a luz do Cinto brilhante e da Lanterna de fogo-fátuo usando a mesma cor e o mesmo ritmo de atualização do jogo (a cada 5 ticks em vez de todo tick), sem varrer buffs a cada quadro. O atalho de ligar/desligar o reforço continua funcionando."
      },
      {
       "label": "",
       "text": "Menos trabalho no servidor: a luz deixou de ser processada na sincronização de slots do servidor, onde não tinha efeito visual."
      },
      {
       "label": "",
       "text": "Novos testes automáticos, incluindo um \"robô sabotador\" que ataca o mod com dados quebrados, valores extremos e acessos simultâneos para pegar bugs antes de chegarem ao jogo."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "<strong>Team XP sharing</strong>: fixed XP not being shared even with the option enabled. The first team created on a server (the usual one among friends) was treated as \"no team\" and left out. Now every team shares combat and settlement XP with nearby teammates as configured."
      },
      {
       "label": "",
       "text": "<strong>Shine belt</strong>: the mod no longer makes the belt brighter for everyone just by being installed. Without the <strong>Dark Ruin</strong> passive (Caverns Master), the light is exactly the vanilla one."
      },
      {
       "label": "",
       "text": "<strong>Will-o'-wisp lantern</strong>: fixed unstable light while equipped. The Dark Ruin boost was applied irregularly at the character's position and fought with the wisp's own light. The boost now follows the wisp itself, in its own color."
      },
      {
       "label": "",
       "text": "Inventory backups: two backups created at the same time no longer overwrite each other, and the \"latest\" used by <strong>/restore inventory</strong> is always the last one saved."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Improvements",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Lighter, steadier light boost: <strong>Dark Ruin</strong> now boosts the Shine belt and Will-o'-wisp lantern with the same color and refresh rhythm as the game (every 5 ticks instead of every tick), without scanning buffs every frame. The boost toggle hotkey still works."
      },
      {
       "label": "",
       "text": "Less server work: light is no longer processed during the server's slot sync, where it had no visual effect."
      },
      {
       "label": "",
       "text": "New automated tests, including a \"saboteur robot\" that attacks the mod with broken data, extreme values and concurrent access to catch bugs before they reach the game."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "3.4",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 2,
  "pt": {
   "title": "🌟 Atualização 3.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "<strong>Mestre das Relíquias</strong>: corrigido o travamento do jogo ao passar o mouse sobre os slots de acessórios, armadura, cosméticos ou habilidade. O bônus de slots era aplicado por engano também nesses inventários, deixando-os maiores do que o jogo esperava. Agora só os slots de acessórios recebem o bônus."
      },
      {
       "label": "",
       "text": "Saves já afetados são reparados sozinhos ao entrar no mundo: os inventários de armadura, cosméticos e habilidade voltam ao tamanho normal, e qualquer item que estivesse nos slots extras volta para a mochila (ou cai no chão se ela estiver cheia). Se algum item não puder ser devolvido, nada é removido e o reparo tenta de novo depois."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "<strong>Relic Master</strong>: fixed the game freezing when hovering over trinket, armor, cosmetic, or ability slots. The slot bonus was wrongly applied to those inventories too, making them larger than the game expected. Now only trinket slots get the bonus."
      },
      {
       "label": "",
       "text": "Saves that were already affected repair themselves when you enter the world: armor, cosmetic, and ability inventories go back to their normal size, and any item in the extra slots returns to your inventory (or drops on the ground if it is full). If an item cannot be returned, nothing is removed and the repair tries again later."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "3.3",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 9,
  "pt": {
   "title": "🌟 Atualização 3.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Fusão Elemental</strong>: com dois mestres de efeito no nível 5, os ataques passam a combinar esses efeitos. Fogo e gelo estilhaçam, veneno e sangue espalham praga, fogo e veneno queimam mais forte, sangue e gelo deixam o próximo golpe mais pesado, e o pesadelo com outro efeito pode causar medo."
      },
      {
       "label": "",
       "text": "<strong>Tempestade Interior</strong>: com Sanguinário, Incendiário, Venenoso, Congelante e Pesadelo no nível 5, o dano dos efeitos contínuos aumenta em 50%."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Cada classe mostra um item próprio na lista e no detalhe, no estilo do jogo."
      },
      {
       "label": "",
       "text": "Novo visual Grimório na janela de habilidades: fundo escuro e opaco com moldura dourada, abas na lateral e o nível de cada classe mostrado em bolinhas douradas. Os textos ficam mais fáceis de ler e o mundo não aparece mais por trás da janela."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Hemorragia Gelada agora realmente aumenta em 30% o próximo golpe direto."
      },
      {
       "label": "",
       "text": "Classes desativadas na configuração não contam mais para Fusão Elemental nem para Tempestade Interior."
      },
      {
       "label": "",
       "text": "Um Estilhaço que mata o alvo agora conta o abate para o jogador."
      },
      {
       "label": "",
       "text": "Os pontos de cada classe (ex.: 0 / 5) não ficam mais cortados pelo botão do nome."
      },
      {
       "label": "",
       "text": "Compatibilidade com Safe Haven QOL 4.8: discos de vinil empilháveis passam a seguir o sistema de pilhas do RPG Skills, e opções removidas do Safe Haven não são mais recriadas no arquivo de configuração."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Elemental Fusion</strong>: with two damage-over-time masters at level 5, attacks start combining those effects. Fire and frost shatter, poison and blood spread plague, fire and poison burn harder, blood and frost make the next hit heavier, and nightmare with another effect can cause fear."
      },
      {
       "label": "",
       "text": "<strong>Inner Storm</strong>: with Bloodthirsty, Incendiary, Venomous, Freezing, and Nightmare all at level 5, damage-over-time effects deal 50% more damage."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Each class shows its own item in the list and in the class detail, in the game's style."
      },
      {
       "label": "",
       "text": "New Grimoire look for the skills window: an opaque dark background with a gold frame, tabs on the side, and each class level shown as gold pips. Text is easier to read, and the world no longer shows through the window."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Frozen Hemorrhage now really adds 30% to the next direct hit."
      },
      {
       "label": "",
       "text": "Classes disabled in config no longer count toward Elemental Fusion or Inner Storm."
      },
      {
       "label": "",
       "text": "A killing Shatter now credits the kill to the player."
      },
      {
       "label": "",
       "text": "Each class's points (e.g. 0 / 5) are no longer cut off by the name button."
      },
      {
       "label": "",
       "text": "Safe Haven QOL 4.8 compatibility: stackable vinyls now follow RPG Skills stack sizes, and options Safe Haven removed are no longer recreated in its config file."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "3.1",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 5,
  "pt": {
   "title": "🌟 Atualização 3.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "A janela de habilidades passa a ter um visual próprio."
      },
      {
       "label": "",
       "text": "Cada classe mostra um emblema próprio na lista e no detalhe."
      },
      {
       "label": "",
       "text": "Os textos de Status, Classes e Loja cabem na moldura, sem cortar a última linha."
      },
      {
       "label": "",
       "text": "Os botões da loja e os nomes das classes acompanham o visual escuro do painel."
      },
      {
       "label": "",
       "text": "Ao passar o mouse, o texto dos botões do painel fica num dourado mais claro."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "The skills window now has its own look."
      },
      {
       "label": "",
       "text": "Each class shows its own emblem in the list and in the class detail."
      },
      {
       "label": "",
       "text": "Status, Classes, and Shop text fits inside the frame, including the last line."
      },
      {
       "label": "",
       "text": "Shop buttons and class names follow the panel's dark look."
      },
      {
       "label": "",
       "text": "Hovering a panel button turns its text a brighter gold."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "3.0",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 8,
  "pt": {
   "title": "🌟 Atualização 3.0 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Um personagem novo, ou o mesmo nome num mundo novo, não herda mais o nível nem os pontos de habilidade de um personagem anterior."
      },
      {
       "label": "",
       "text": "Resetar para o nível 0 permanece depois de sair e entrar de novo. Antes, o nível antigo podia voltar na próxima entrada."
      },
      {
       "label": "",
       "text": "Quem já tem a progressão gravada naquele personagem continua com ela."
      },
      {
       "label": "",
       "text": "<strong>Golpe de Ouro</strong> volta a dar ouro no multiplayer para quem não está hospedando. O ouro do acerto chega no inventário ou na bolsa de moedas, também com projétil, magia e invocação."
      },
      {
       "label": "",
       "text": "Pegar o <strong>Mestre das Relíquias</strong> e entrar numa caverna, ou reconectar, não trava mais o jogo. O personagem volta a carregar com o mod."
      },
      {
       "label": "",
       "text": "O <strong>XP de combate do time</strong> volta a contar para quem está no mesmo time, no mesmo mapa e perto, inclusive quando a morte vem de projétil, magia ou invocação."
      },
      {
       "label": "",
       "text": "<strong>LB</strong> e <strong>RB</strong> voltam a rolar a barra de atalhos no controle, em qualquer layout, inclusive o padrão. O combo dos dois bumpers continua só para abrir a janela do mod."
      },
      {
       "label": "",
       "text": "No controle, a barra de atalhos segue o layout de cada aparelho. A janela do mod abre ao segurar os dois botões dessa barra e, aberta, usa os botões de menu do jogo."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 3.0 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "A new character, or the same name in a new world, no longer inherits level or skill points from a previous character."
      },
      {
       "label": "",
       "text": "Resetting to level 0 stays that way after you leave and come back. Before, the old level could return on the next entry."
      },
      {
       "label": "",
       "text": "A character that already has progression saved on that character keeps it."
      },
      {
       "label": "",
       "text": "<strong>Gold Strike</strong> gives gold again in multiplayer for players who are not hosting. Hit gold reaches your inventory or coin pouch, including projectiles, magic, and summons."
      },
      {
       "label": "",
       "text": "Taking <strong>Relic Master</strong> and entering a cave, or reconnecting, no longer freezes the game. That character loads again with the mod."
      },
      {
       "label": "",
       "text": "<strong>Team combat XP</strong> counts again for players on the same team, on the same map, and nearby, including kills from projectiles, magic, or summons."
      },
      {
       "label": "",
       "text": "<strong>LB</strong> and <strong>RB</strong> scroll the hotbar again on a controller, on any layout, including the default. The two-bumper combo still only opens the mod window."
      },
      {
       "label": "",
       "text": "On a controller, the hotbar follows each device's layout. The mod window opens when you hold both of those hotbar buttons and, once open, uses the game's menu buttons."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.9",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 6,
  "pt": {
   "title": "🌟 Atualização 2.9 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "<strong>Raio de aggro das invocações</strong>: no Config você liga/desliga e escolhe quantos tiles (padrão 10) a partir de você. Só monstros hostis dentro desse raio puxam combate automático. Cavernídeos continuam podendo ser caçados longe — as invocações vão até eles e voltam. Monstros fora do raio são ignorados no caminho."
      },
      {
       "label": "",
       "text": "Atalho em <strong>Controles</strong> para ligar/desligar a caça a <strong>Cavernídeos</strong> pelas invocações (por jogador; no Config do servidor a opção global continua valendo)."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Invocações voltam a caçar <strong>Cavernídeos</strong> de forma confiável. Antes, um monstro longe no mapa (ou um hostil perto de você) podia impedir a caça por completo; agora só hostis no raio de aggro competem com o cavernídeo, sem travar a caça quando não há combate real."
      },
      {
       "label": "",
       "text": "Ao encolher slots da <strong>Mestre das Relíquias</strong> (respec de atualização ou reset de pontos), trinkets nos slots extras voltam para o inventário ou caem no chão — não somem mais se a devolução falhar (o encolhimento é cancelado e o item permanece equipado)."
      },
      {
       "label": "",
       "text": "Corrigido o bug em que 1 ponto em <strong>Mestre das Relíquias</strong> fazia os slots de trinket aumentarem de +4 a cada vez que você saía e entrava no mapa."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Menos travadinhas no servidor: Auto Poção, passivas de tick e checagem de hostis perto das invocações ficaram mais leves, sem mudar o comportamento no jogo."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.9 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "<strong>Summon aggro radius</strong>: in Config you can turn it on/off and set how many tiles (default 10) from you. Only hostile monsters inside that radius pull automatic combat. Cavelings can still be hunted from far away — summons go to them and return. Hostiles outside the radius are ignored along the way."
      },
      {
       "label": "",
       "text": "<strong>Controls</strong> hotkey to turn <strong>Caveling</strong> hunting by summons on/off (per player; the server Config global option still applies)."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Summons reliably hunt <strong>Cavelings</strong> again. Before, a far-away hostile (or a hostile near you) could stop the hunt entirely; now only hostiles in the aggro radius compete with the caveling, without locking hunting when there is no real fight."
      },
      {
       "label": "",
       "text": "When <strong>Relic Master</strong> slots shrink (update respec or point reset), trinkets in the extra slots go to your inventory or drop on the ground — they no longer vanish if recovery fails (shrink is cancelled and the item stays equipped)."
      },
      {
       "label": "",
       "text": "Fixed a bug where 1 point in <strong>Relic Master</strong> made trinket slots grow by +4 every time you left and re-entered the map."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Fewer server hitch moments: Auto Potion, tick passives, and nearby-hostile checks for summons are lighter, with the same in-game behavior."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.8",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 9,
  "pt": {
   "title": "🌟 Atualização 2.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Invocações passam a caçar <strong>Cavernídeos</strong> sozinhas (sem precisar travar alvo). Se houver monstro hostil por perto, priorizam o combate. Dá para desligar no menu de configuração."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatível com o Necesse <strong>1.3.3</strong>. Hosts e clientes precisam atualizar o jogo juntos."
      },
      {
       "label": "",
       "text": "Compatível com <strong>Safe Haven QOL 4.0</strong>: pilha universal e sistemas compartilhados (pilha, veios, incinerador, triple loot) continuam sob a autoridade do RPG Skills."
      },
      {
       "label": "",
       "text": "Traduções pt-BR do overlay deixam de sobrescrever textos bons do Safe Haven (menus e Blueprints usam o idioma do próprio Safe Haven)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Mineração em veios: paredes de pedra (e variantes profundas/pântano), colunas e pilares passam a entrar no veia como as outras paredes."
      },
      {
       "label": "",
       "text": "Mineração em veios: troncos como bambu, pinheiro, palmeira, salgueiro, maçã e banana passam a encadear corretamente (antes só as versões com “árvore” no nome)."
      },
      {
       "label": "",
       "text": "Quebrar objetos e pisos com o Mestre do Loot / XP de colheita continua estável na 1.3.3 (o jogo mudou o caminho de destruição; o mod acompanhou)."
      },
      {
       "label": "",
       "text": "Comando de buff de XP: limpar ou trocar o buff (off / outro multiplicador) deixa de ficar “preso” no valor antigo em alguns casos."
      },
      {
       "label": "",
       "text": "Menu de configuração: textos novos (slots de trinket pelo Config, excluir Tablets de Incursão do loot, forçar triple loot do Safe Haven off) deixam de aparecer em inglês nos outros idiomas."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Summons now hunt <strong>Cavelings</strong> on their own (no need to lock a target). If a hostile is nearby, they prioritize combat. You can turn this off in the config menu."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatible with Necesse <strong>1.3.3</strong>. Hosts and clients need to update the game together."
      },
      {
       "label": "",
       "text": "Compatible with <strong>Safe Haven QOL 4.0</strong>: universal stacks and shared systems (stack size, vein mining, incinerator, triple loot) stay under RPG Skills authority."
      },
      {
       "label": "",
       "text": "pt-BR overlay translations no longer overwrite good Safe Haven text (menus and Blueprints use Safe Haven’s own locale)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Vein mining: stone walls (including deep/swamp variants), columns, and pillars now join the vein like other walls."
      },
      {
       "label": "",
       "text": "Vein mining: trunks such as bamboo, pine, palm, willow, apple, and banana now chain correctly (before, only ids with “tree” in the name did)."
      },
      {
       "label": "",
       "text": "Breaking objects and floors with Loot Master / harvest XP stays stable on 1.3.3 (the game changed the destroy path; the mod followed)."
      },
      {
       "label": "",
       "text": "XP buff command: clearing or swapping the buff (off / another multiplier) no longer gets stuck on the old value in some cases."
      },
      {
       "label": "",
       "text": "Config menu: newer options (Config trinket slots, exclude Incursion Tablets from loot, force Safe Haven triple loot off) no longer stay in English in other languages."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.7",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 16,
  "pt": {
   "title": "🌟 Atualização 2.7 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Config: dá para definir um bônus fixo de slots de acessórios (até 255). Com essa opção ligada, o bônus de slots da Mestre das Relíquias deixa de valer. Valores muito altos deixam a tela de equipamento bem larga (o jogo não tem rolagem nessa grade)."
      },
      {
       "label": "",
       "text": "Config: opção para a Mestre do Loot não multiplicar Tablets de Incursão (desligada por padrão, igual ao comportamento anterior)."
      },
      {
       "label": "",
       "text": "Config: opção para, nesta atualização (e nas próximas, se continuar ligada), zerar só as classes uma vez por versão. Os pontos voltam livres. Nível, XP e Maestria da Loja não mudam. Acessórios extras da Mestre das Relíquias vão para o inventário ou para o chão. Um backup de inventário é feito antes; se algo falhar, use o restore de inventário do comando do mod."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Textos de bônus das classes: o nome do efeito não se repete no valor (ex.: duração de poção mostra só +25%)."
      },
      {
       "label": "",
       "text": "Tooltips da janela do RPG Skills (Classes e Loja): textos longos deixam de quebrar no meio da frase."
      },
      {
       "label": "",
       "text": "Traço Maior Fã (português): a tooltip deixa de misturar chave interna no texto; descrição sem tratamento masculino forçado."
      },
      {
       "label": "",
       "text": "Mestre das Relíquias: itens de outros mods que aumentam slots de acessórios passam a funcionar; acessórios não somem ao reduzir slots."
      },
      {
       "label": "",
       "text": "Mestre do Loot: móveis e máquinas colocados deixam de ser multiplicados ao destruir; mineração/árvores/plantas continuam elegíveis."
      },
      {
       "label": "",
       "text": "Mestre do Loot: quebrar piso ou parede devolve a quantidade original (não multiplica). Mineração, árvores, plantas, loot de inimigos, pesca e craft continuam iguais."
      },
      {
       "label": "",
       "text": "Loja: os bônus de XP 2x, 5x e 10x deixam de mostrar um ponto de interrogação no nome."
      },
      {
       "label": "",
       "text": "Golpe de Ouro: se você tiver Bolsa de Moedas, o ouro entra nela; se não tiver, as moedas vão para o inventário."
      },
      {
       "label": "",
       "text": "Upgrades de pilha e baús do mundo: salvam na hora após a compra (não só no autosave)."
      },
      {
       "label": "",
       "text": "Menos lag ao usar inventário/baús com pilha do mundo aumentada."
      },
      {
       "label": "",
       "text": "Compatibilidade Safe Haven: triple loot forçado desligado por padrão para não somar com a Mestre do Loot."
      },
      {
       "label": "",
       "text": "Colonos deixam de andar aos trancos por atualizações repetidas de movimento."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Colonos e bônus de classe deixam de recalcular o mesmo efeito o tempo todo, o que reduz travadinhas no servidor."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.7 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "What's New",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Config: you can set a fixed accessory-slot bonus (up to 255). While that option is on, Relic Master's slot bonus no longer applies. Very high values make the equipment panel very wide (vanilla has no scroll on that grid)."
      },
      {
       "label": "",
       "text": "Config: option to stop Loot Master from multiplying Incursion Tablets (off by default, same as before)."
      },
      {
       "label": "",
       "text": "Config: option that, on this update (and later ones if it stays on), resets only classes once per version. Spent points come back as free points. Level, XP, and Shop Mastery stay. Extra Relic Master accessory slots go to inventory or the ground. An inventory backup runs first; if something goes wrong, use the mod command inventory restore."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Class bonus text: the effect name no longer repeats in the value (e.g. potion duration shows just +25%)."
      },
      {
       "label": "",
       "text": "RPG Skills window tooltips (Classes and Shop): long text no longer breaks awkwardly mid-sentence."
      },
      {
       "label": "",
       "text": "Biggest Fan trait (Portuguese): tooltip no longer mixes an internal key into the text; description avoids forced masculine wording."
      },
      {
       "label": "",
       "text": "Relic Master: third-party trinket-slot items work correctly; equipped trinkets are no longer lost when slots shrink."
      },
      {
       "label": "",
       "text": "Loot Master: placed furniture/machines are no longer multiplied on destroy; mining/trees/plants stay eligible."
      },
      {
       "label": "",
       "text": "Loot Master: breaking a floor or wall returns the original amount (no multiplier). Mining, trees, plants, enemy loot, fishing, and crafting stay the same."
      },
      {
       "label": "",
       "text": "Shop: the 2x, 5x, and 10x XP bonuses no longer show a question mark in the name."
      },
      {
       "label": "",
       "text": "Gold Strike: if you have a Coin Pouch, gold goes into it; otherwise coins go into your inventory."
      },
      {
       "label": "",
       "text": "World stack and chest upgrades: save immediately after purchase (not only on autosave)."
      },
      {
       "label": "",
       "text": "Less lag when using inventory/chests with an upgraded world stack size."
      },
      {
       "label": "",
       "text": "Safe Haven compat: triple loot forced off by default so it does not stack with Loot Master."
      },
      {
       "label": "",
       "text": "Settlers no longer hitch while walking because of repeated movement updates."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Settlers and class bonuses stop recalculating the same effect every moment, which cuts server hitching."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.6",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 6,
  "pt": {
   "title": "🌟 Atualização 2.6 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Auto-Seleção de Arma</strong>: recurso de qualidade de vida gratuito que escolhe automaticamente o slot certo da hotbar (corpo a corpo, à distância, magia ou invocação) quando há inimigo ou boneco de treino a até 12 tiles. Sem monstro por perto, não troca o que você está usando — picareta, machado, pá e outras ferramentas ficam no lugar. Nunca escolhe TNT, bombas ou itens explosivos no lugar de uma arma. Só troca a arma — você continua atacando normalmente. Ative ou desative pelo atalho nas opções de controles."
      },
      {
       "label": "",
       "text": "<strong>Sono Acelerado</strong>: ao dormir na cama entre 20h e 3h, a noite passa quase na hora. Se dormir antes da meia-noite, você acorda na manhã do dia seguinte (o calendário do jogo muda junto). Se dormir depois da meia-noite (até 3h), acorda por volta das 8h no mesmo dia. Fora desse horário, o sono continua normal. Dá para ligar ou desligar no menu de configuração do RPG Skills."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Mestre do Loot na forja, fornalha e outras máquinas: o bônus continua valendo quando você tem pontos na classe, mas agora usa a atribuição correta — seu craft manual, o dono do assentamento da máquina ou quem abriu a máquina por último. Corrigido o caso em que a forja multiplicava sem pontos por causa de perfil antigo/offline ou de outro jogador online."
      },
      {
       "label": "",
       "text": "Colheita automática (colonos) e quebra de blocos: o bônus de loot passa a usar o dono do assentamento da área quando não há jogador direto, em vez de puxar o melhor perfil carregado no servidor."
      },
      {
       "label": "",
       "text": "Configuração do Safe Haven QOL: ao salvar opções e reiniciar, as escolhas deixam de ser sobrescritas pelo RPG Skills. A mineração de veios compartilhada continua sob o RPG Skills por padrão (evita conflito); dá para ajustar isso na seção Servidor / Compat do menu do RPG Skills."
      },
      {
       "label": "",
       "text": "Menu de configuração do RPG Skills: salvar vazio não finge gravação; ao reabrir, o menu mostra os valores atuais; intervalos de backup batem com os limites reais."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.6 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Auto Weapon Select</strong>: free quality-of-life that picks the right hotbar slot (melee, ranged, magic, or summon) when a hostile mob or training dummy is within 12 tiles. With no monster nearby, it leaves your current item alone — pickaxe, axe, shovel, and other tools stay selected. It never picks TNT, bombs, or other explosives instead of a real weapon. It only switches weapons — you still attack as usual. Toggle it with the control binding in the options menu."
      },
      {
       "label": "",
       "text": "<strong>Accelerated Sleep</strong>: when you sleep in a bed between 8 PM and 3 AM, night passes almost instantly. Sleep before midnight and you wake on the next morning (the in-game calendar day advances with it). Sleep after midnight (until 3 AM) and you wake around 8 AM the same day. Outside that window, sleep stays normal. You can turn it on or off in the RPG Skills config menu."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Loot Master on forges, furnaces, and other machines: the multiplier still applies when you have points in the class, but now uses the correct attribution — your manual craft, the settlement owner of the machine, or whoever opened the machine last. Fixed cases where the forge multiplied with zero points because of an old/offline profile or another online player."
      },
      {
       "label": "",
       "text": "Automated harvest (settlers) and block breaking: loot bonus now uses the settlement owner of the area when there is no direct player, instead of pulling the best profile loaded on the server."
      },
      {
       "label": "",
       "text": "Safe Haven QOL settings: saving options and restarting no longer gets overwritten by RPG Skills. Shared vein mining stays under RPG Skills by default (avoids conflicts); you can change that in the RPG Skills Server / Compat config section."
      },
      {
       "label": "",
       "text": "RPG Skills config menu: empty save no longer pretends it wrote; reopening shows current values; backup interval limits match the real caps."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.5",
  "tag": "major",
  "tagClass": "major",
  "tagKey": "changelog.tag.major",
  "total": 53,
  "pt": {
   "title": "🌟 Atualização 2.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Arquivo de configuração do mod bem mais completo, com seções claras e comentários em português explicando cada opção, o valor padrão e os limites."
      },
      {
       "label": "",
       "text": "Dá para ligar ou desligar recursos do mod: fogos no level up, botão no inventário, mensagem de boas-vindas, Minerador Explosivo na Loja, linha de XP em equipe no Status, comando de restaurar inventário e compra de buff de XP."
      },
      {
       "label": "",
       "text": "Cada passiva nomeada também pode ser ligada ou desligada na configuração (Vein Mining, Auto Poção, Bênção Vital, Deus do Dano e as demais)."
      },
      {
       "label": "",
       "text": "Economia da Loja ajustável: custo e tamanho dos upgrades de baú (até 1000 slots), duração do buff de XP, ritmo de XP de settlement, tamanho do Vein Mining e escala dos fogos de level up."
      },
      {
       "label": "",
       "text": "Classes podem ser habilitadas ou desabilitadas por aba na configuração."
      },
      {
       "label": "",
       "text": "No menu inicial, o botão <strong>RPG SKILLS CONFIG</strong> abre uma janela com todas essas opções; ao salvar, reinicie o jogo para aplicar de ponta a ponta."
      },
      {
       "label": "",
       "text": "Textos do menu de configuração traduzidos em todos os idiomas do mod (mesmas opções, mesmo significado)."
      },
      {
       "label": "",
       "text": "Admins podem usar <strong>/rpgskills config reload</strong> para releitura na memória (o restart completo ainda é o caminho mais seguro)."
      },
      {
       "label": "",
       "text": "Em multiplayer, opção para exigir admin nas compras de stack do mundo e de slots de baú na Loja (buff de XP da Loja continua separado)."
      },
      {
       "label": "",
       "text": "Limite de progressão protegido: no máximo 5 pontos por classe e nível máximo de 165 (33 classes × 5)."
      },
      {
       "label": "",
       "text": "Com Safe Haven / Torvians, o RPG Skills continua mandando no incinerador por padrão (dá para mudar na configuração se quiser)."
      },
      {
       "label": "",
       "text": "Opção de log resumido na inicialização mostrando o que saiu do padrão."
      },
      {
       "label": "",
       "text": "Nova passiva <strong>Reflexo do Pescador</strong> (Mestre dos Mares nível 1): quando o peixe morde, a captura é automática e a vara é lançada de novo no mesmo ponto — pesca AFK, respeitando linhas extras e bônus de pesca."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Janela de skills mais limpa: a Loja ficou mais compacta e organizada (bônus de XP, stack, baús e Minerador Explosivo)."
      },
      {
       "label": "",
       "text": "Botões de reset na aba Status deixam claro que afetam o personagem: <strong>Resetar pontos de classe</strong> e <strong>Zerar progressão</strong> — sem confundir com redefinir stack ou slots na Loja."
      },
      {
       "label": "",
       "text": "Textos da interface (barra de XP, botões e tooltips) passam pelos idiomas do mod de forma consistente."
      },
      {
       "label": "",
       "text": "Descrições das classes de combate explicam melhor o <strong>Deus do Dano</strong> (quando Guerra, Atirador, Magia e Invocador estão no nível 5) e o dano ao longo do tempo de Congelante e Pesadelo."
      },
      {
       "label": "",
       "text": "Textos de Vitalidade, Colossal e Resistência Elemental ficam mais claros (Bênção Vital, cooldown de 30s, imunidades e redução a fogo)."
      },
      {
       "label": "",
       "text": "Mestre das Cavernas deixa claro no nível 5 que libera a compra do Minerador Explosivo na Loja."
      },
      {
       "label": "",
       "text": "Ruína da Escuridão descreve o aumento de luz certo (de 250 para 350)."
      },
      {
       "label": "",
       "text": "Natureza, Auto Poção, Barriga Sempre Cheia e Colheita do Rancho ficam mais claros na interface e nas passivas."
      },
      {
       "label": "",
       "text": "Mestre das Máquinas documenta o incinerador: mais rápido e queima um pack inteiro por ciclo. Com Safe Haven, quem manda é o RPG Skills (incinerador instantâneo do outro mod fica desligado)."
      },
      {
       "label": "",
       "text": "Comando <strong>/rpgskills status</strong> mostra nível, XP, pontos livres e buff de XP."
      },
      {
       "label": "",
       "text": "Ajuda dos comandos marca o que é <strong>admin</strong> e o que é <strong>jogador</strong>; stack admin aceita de 1x a 1000x."
      },
      {
       "label": "",
       "text": "Idioma coreano do mod traduzido de verdade; textos de comando seguem o idioma do jogo."
      },
      {
       "label": "",
       "text": "Aba Status com mais espaço entre as linhas (textos menos grudados)."
      },
      {
       "label": "",
       "text": "Em português do Brasil, o mod deixa de sobrescrever textos que o próprio Necesse já traduz — e completa só o que o jogo ainda deixa em inglês (tooltips, controles e poucas frases)."
      },
      {
       "label": "",
       "text": "Comida e itens que estragam: em vez de perder a pilha inteira de uma vez, some <strong>1 por ciclo</strong>; a última unidade vira comida estragada. Dá para desligar em <strong>RPG SKILLS CONFIG</strong>."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Painel de Classes com mais espaço entre os bônus atuais e o próximo ponto, para textos longos não se sobreporem."
      },
      {
       "label": "",
       "text": "Sanguinário, Congelante e Pesadelo deixam de mostrar na lista de bônus por ponto efeitos que só existem no nível 5 (armadura quebrada, congelar e hitkill) — esses efeitos continuam só no desbloqueio máximo."
      },
      {
       "label": "",
       "text": "Resistência Elemental no nível certo <strong>bloqueia</strong> debuffs de verdade (não só remove depois)."
      },
      {
       "label": "",
       "text": "Colossal não aumenta mais regeneração de resiliência por engano; a defesa continua sendo a proteção ao tomar dano."
      },
      {
       "label": "",
       "text": "Bênção Vital funciona só com a classe Vitalidade (não depende mais do Sangrento)."
      },
      {
       "label": "",
       "text": "Sobrevivência a dano fatal da Vitalidade agora pode salvar de um golpe letal (com intervalo entre usos)."
      },
      {
       "label": "",
       "text": "Mestre da Construção: alcance de interação agora afeta colocar, quebrar e usar objetos/NPCs — não aumenta mais a coleta de itens (isso fica com Relíquias)."
      },
      {
       "label": "",
       "text": "Mestre dos Mares: o poder de pesca reduz o tempo de espera sem tornar a pesca quase instantânea só por ter linhas extras."
      },
      {
       "label": "",
       "text": "Auto Poção da Alquimia deixa claro: em até 50% de vida, usa poções até encher."
      },
      {
       "label": "",
       "text": "Em servidor dedicado, comandos de admin do RPG Skills exigem permissão real (não basta ser o único jogador online)."
      },
      {
       "label": "",
       "text": "Baixar o nível com <strong>/rpgskills set level</strong> não passa se você tiver mais pontos de classe gastos do que o novo nível permite — use reset de pontos antes."
      },
      {
       "label": "",
       "text": "Depois de morrer, os bônus de classe voltam a funcionar sem precisar de reset completo."
      },
      {
       "label": "",
       "text": "Vermes (areia, slime e similares) não dão mais XP por cada pedaço do corpo — só a cabeça conta."
      },
      {
       "label": "",
       "text": "Pescar peixe volta a dar XP de trabalho: <strong>5 por lançamento</strong> da vara (1 ou vários peixes no mesmo lançamento contam como um), dentro ou fora do assentamento — manual ou com Reflexo do Pescador."
      },
      {
       "label": "",
       "text": "Boomerangs e a adaga de carapaça dão para aprimorar e encantar mesmo com o tamanho de pilha do mundo aumentado."
      },
      {
       "label": "",
       "text": "No menu inicial, ao trocar o idioma do jogo, a janela <strong>RPG SKILLS CONFIG</strong> atualiza os textos na hora (não fica presa no idioma anterior)."
      },
      {
       "label": "",
       "text": "A perda de XP ao morrer passa a respeitar de verdade a configuração (ligar/desligar e a fração escolhida em <strong>RPG SKILLS CONFIG</strong> / arquivo de config)."
      },
      {
       "label": "",
       "text": "Compras na Loja (stack do mundo e slots de baú) ficam mais seguras: a cobrança e o upgrade acontecem juntos, sem perder moedas/barras se algo falhar no meio."
      },
      {
       "label": "",
       "text": "Bônus do Mestre das Máquinas vale pelas máquinas do <strong>assentamento</strong> (não pelo maior nível de classe entre todos os jogadores online)."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Corrigidos travamentos e picos de lag no servidor (incluindo singleplayer) causados por um registro de depuração que escrevia no disco o tempo todo."
      },
      {
       "label": "",
       "text": "O sistema de tamanho de pilha ficou mais leve: evita trabalho pesado quando não é necessário."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatível com o Necesse <strong>1.3.2</strong>. Hosts e clientes precisam atualizar o jogo juntos."
      },
      {
       "label": "Prioridade máxima:",
       "text": "deixe o RPG Skills no topo da lista de mods (acima de todos os outros)."
      },
      {
       "label": "",
       "text": "Compatível com <strong>Safe Haven QOL 3.5</strong>: com os dois ativos, o RPG Skills manda em tamanho de pilha, incinerador, mineração em veia e banners empilháveis (o Safe Haven continua com o resto do QoL)."
      },
      {
       "label": "",
       "text": "Textos do Safe Haven em português do Brasil pela ponte de localização do RPG Skills (menu e flags do Torvians)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Much richer mod config file, with clear sections and Portuguese comments explaining each option, its default, and its limits."
      },
      {
       "label": "",
       "text": "Toggle mod features on or off: level-up fireworks, inventory button, welcome message, Explosive Miner in the Shop, team XP status line, inventory restore command, and XP buff purchases."
      },
      {
       "label": "",
       "text": "Each named passive can also be toggled in the config (Vein Mining, Auto Potion, Vital Blessing, Damage God, and the rest)."
      },
      {
       "label": "",
       "text": "Shop economy is adjustable: chest upgrade cost and size (up to 1000 slots), XP buff duration, settlement XP pacing, Vein Mining burst size, and level-up fireworks scale."
      },
      {
       "label": "",
       "text": "Classes can be enabled or disabled by tab in the config."
      },
      {
       "label": "",
       "text": "On the main menu, the <strong>RPG SKILLS CONFIG</strong> button opens a window with all of these options; after saving, restart the game to apply everything end to end."
      },
      {
       "label": "",
       "text": "Config menu text is translated in every language the mod supports (same options, same meaning)."
      },
      {
       "label": "",
       "text": "Admins can run <strong>/rpgskills config reload</strong> to reload into memory (a full restart is still the safest path)."
      },
      {
       "label": "",
       "text": "In multiplayer, an option can require admin for world stack and chest-slot Shop upgrades (Shop XP buff stays separate)."
      },
      {
       "label": "",
       "text": "Progression caps protected: at most 5 points per class and max level 165 (33 classes × 5)."
      },
      {
       "label": "",
       "text": "With Safe Haven / Torvians, RPG Skills still owns the incinerator by default (you can change that in the config if you want)."
      },
      {
       "label": "",
       "text": "Optional boot summary log showing what differs from the defaults."
      },
      {
       "label": "",
       "text": "New passive <strong>Angler's Reflex</strong> (Sea Master level 1): when a fish bites, the catch is automatic and the rod is cast again at the same spot — AFK fishing, with extra lines and fishing bonuses still applying."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Cleaner skills window: the Shop tab is more compact and organized (XP bonuses, stack, chests, and Explosive Miner)."
      },
      {
       "label": "",
       "text": "Status-tab reset buttons make it clear they affect your character: <strong>Reset class points</strong> and <strong>Reset progression</strong> — so they are not confused with resetting stack or chest slots in the Shop."
      },
      {
       "label": "",
       "text": "Interface text (XP bar, buttons, and tooltips) goes through the mod languages consistently."
      },
      {
       "label": "",
       "text": "Combat class descriptions better explain <strong>Damage God</strong> (when War Master, Marksman, Magic Master, and Summon Master are all at level 5) and Congelante/Pesadelo damage over time."
      },
      {
       "label": "",
       "text": "Vitality, Colossal, and Elemental Resistance texts are clearer (Vital Blessing, 30s cooldown, immunities and fire reduction)."
      },
      {
       "label": "",
       "text": "Cavern Master at level 5 clearly unlocks Explosive Miner purchase in the Shop."
      },
      {
       "label": "",
       "text": "Dark Ruin describes the correct light boost (from 250 to 350)."
      },
      {
       "label": "",
       "text": "Nature, Auto Potion, Always Full, and Ranch Harvest texts are clearer in the UI and passives."
      },
      {
       "label": "",
       "text": "Machine Master documents the incinerator: faster and burns one full pack per cycle. With Safe Haven, RPG Skills is in charge (the other mod's instant incinerator is turned off)."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills status</strong> shows level, XP, free points, and XP buff."
      },
      {
       "label": "",
       "text": "Command help marks what is <strong>admin</strong> vs <strong>player</strong>; admin stack accepts 1x to 1000x."
      },
      {
       "label": "",
       "text": "Korean mod language fully translated; command text follows the game language."
      },
      {
       "label": "",
       "text": "Status tab has more space between lines (less cramped text)."
      },
      {
       "label": "",
       "text": "In Brazilian Portuguese, the mod no longer overrides texts the game already translates — it only fills what Necesse still leaves in English (tooltips, controls, and a few phrases)."
      },
      {
       "label": "",
       "text": "Spoiling food and items: instead of losing a whole stack at once, you lose <strong>1 per cycle</strong>; the last unit becomes spoiled food. Toggle it in <strong>RPG SKILLS CONFIG</strong>."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Classes panel has more space between current bonuses and the next point, so long texts do not overlap."
      },
      {
       "label": "",
       "text": "Sanguinario, Congelante, and Pesadelo no longer list per-point bonuses for effects that only exist at level 5 (broken armor, freeze, and hitkill) — those stay on the max-level unlock only."
      },
      {
       "label": "",
       "text": "Elemental Resistance at the right level truly <strong>blocks</strong> debuffs (not only removes them later)."
      },
      {
       "label": "",
       "text": "Colossal no longer boosts resilience regen by mistake; defense remains the on-hit protection."
      },
      {
       "label": "",
       "text": "Vital Blessing works from Vitality Master alone (no longer depends on Blood Master)."
      },
      {
       "label": "",
       "text": "Vitality Master fatal survival can now save you from a lethal hit (with a cooldown between procs)."
      },
      {
       "label": "",
       "text": "Construction Master: interaction range now affects placing, breaking, and using objects/NPCs — it no longer boosts item pickup (that stays with Relics)."
      },
      {
       "label": "",
       "text": "Seas Master: fishing power shortens wait time without making fishing nearly instant just from extra lines."
      },
      {
       "label": "",
       "text": "Alchemy Auto Potion is clear: at or below 50% HP, uses potions until full."
      },
      {
       "label": "",
       "text": "On dedicated servers, RPG Skills admin commands require real admin permission (being the only online player is not enough)."
      },
      {
       "label": "",
       "text": "Lowering level with <strong>/rpgskills set level</strong> is blocked if spent class points exceed the new level budget — reset points first."
      },
      {
       "label": "",
       "text": "After death, class bonuses work again without needing a full reset."
      },
      {
       "label": "",
       "text": "Worms (sand, slime, and similar) no longer grant XP for every body segment — only the head counts."
      },
      {
       "label": "",
       "text": "Catching fish grants work XP again: <strong>5 per cast</strong> (one or many fish on the same cast count as one), inside or outside a settlement — manual or with Angler's Reflex."
      },
      {
       "label": "",
       "text": "Boomerangs and the carapace dagger can be upgraded and enchanted even when world stack size is increased."
      },
      {
       "label": "",
       "text": "On the main menu, changing the game language updates the <strong>RPG SKILLS CONFIG</strong> window text right away (it no longer sticks to the previous language)."
      },
      {
       "label": "",
       "text": "XP loss on death now truly follows the config (toggle and fraction in <strong>RPG SKILLS CONFIG</strong> / config file)."
      },
      {
       "label": "",
       "text": "Shop purchases (world stack and chest slots) are safer: payment and upgrade happen together, so you do not lose coins/bars if something fails mid-purchase."
      },
      {
       "label": "",
       "text": "Machine Master bonuses apply to machines in the <strong>settlement</strong> (not the highest class level among all online players)."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Fixed server freezes and lag spikes (including singleplayer) caused by leftover debug logging that kept writing to disk."
      },
      {
       "label": "",
       "text": "Stack-size handling is lighter: it skips heavy work when it is not needed."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatible with Necesse <strong>1.3.2</strong>. Hosts and clients need to update the game together."
      },
      {
       "label": "Maximum priority:",
       "text": "keep RPG Skills at the top of your mod list (above every other mod)."
      },
      {
       "label": "",
       "text": "Compatible with <strong>Safe Haven QOL 3.5</strong>: when both are active, RPG Skills owns stack size, incinerator, vein mining, and stackable banners (Safe Haven keeps its other QoL)."
      },
      {
       "label": "",
       "text": "Safe Haven Brazilian Portuguese texts via the RPG Skills localization bridge (Torvians menu and flags)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.4",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 8,
  "pt": {
   "title": "🌟 Atualização 2.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "XP de trabalho dos aldeões do settlement também pode ser compartilhado com o time perto (igual ao XP de combate). Dá para ligar ou desligar no arquivo de configuração geral do mod."
      },
      {
       "label": "",
       "text": "Configurações do mod (progressão, classes, pilhas, QoL, backup de inventário e interface) ficam em um único arquivo geral, organizado por seções. Continuam separados: mensagem de boas-vindas por mundo, perfis de jogador e cópias de inventário."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "World Stack: tábuas de portal (Gateway Tablets) com níveis ou biomas diferentes não se misturam mais — cada uma mantém suas propriedades."
      },
      {
       "label": "",
       "text": "Mestre do Loot: dinamite, bombas e quebras em massa não multiplicam o mesmo drop várias vezes (fim dos milhões de recursos de uma vez)."
      },
      {
       "label": "",
       "text": "Mestre dos Reinos: qualidade de vida dos aldeões fica no teto normal do jogo — sem velocidade absurda / teleporte."
      },
      {
       "label": "",
       "text": "Controle: hotkeys do mod não interferem mais no botão de sprint (habilidade de trinket)."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Continua compatível com o Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Prioridade máxima:",
       "text": "deixe o RPG Skills no topo da lista de mods (acima de todos os outros)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Settlement villager work XP can also be shared with nearby teammates (same idea as combat XP). You can turn it on or off in the mod's general config file."
      },
      {
       "label": "",
       "text": "Mod settings (progression, classes, stacks, QoL, inventory backup settings, and UI) live in one general config file organized by sections. Still separate: per-world welcome message, player profiles, and inventory backup copies."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "World Stack: Gateway Tablets with different levels or biomes no longer merge — each keeps its own properties."
      },
      {
       "label": "",
       "text": "Loot Master: dynamite, bombs, and mass breaks no longer multiply the same drop over and over (no more millions of resources at once)."
      },
      {
       "label": "",
       "text": "Realm Master: settler quality of life stays at the normal game cap — no absurd speed / teleporting villagers."
      },
      {
       "label": "",
       "text": "Controller: mod hotkeys no longer interfere with the sprint button (trinket ability)."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Still compatible with Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Maximum priority:",
       "text": "keep RPG Skills at the top of your mod list (above every other mod)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.3",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 14,
  "pt": {
   "title": "🌟 Atualização 2.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "O jogo guarda automaticamente até 5 cópias do seu inventário e equipamento a cada 10 minutos enquanto você está online."
      },
      {
       "label": "",
       "text": "Use <strong>/rpgskills restore inventory</strong> para voltar à cópia mais recente, ou <strong>/rpgskills restore inventory list</strong> para ver as datas salvas."
      },
      {
       "label": "",
       "text": "Aba Classes redesenhada: lista à esquerda com ícones de itens do jogo e nível; à direita, bônus atuais, seta e o ganho do próximo ponto (incluindo desbloqueios de nível); um botão para adicionar ponto. Só a lista rola."
      },
      {
       "label": "",
       "text": "Aba Status em dois painéis: Manual de Magia com dados do personagem à esquerda; Livro de Magias Proibidas com bônus e passivas ativas à direita."
      },
      {
       "label": "",
       "text": "No controle, LB/RB trocam as abas; o D-pad navega a lista e o painel de detalhe."
      },
      {
       "label": "",
       "text": "A janela do RPG Skills fecha sozinha quando o menu de pause (ESC) abre."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Agradecimentos",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "Ideias trazidas por <a href=\"https://steamcommunity.com/id/megafrigaa\" target=\"_blank\" rel=\"noopener\">MegaFriga</a> foram ajustadas e aperfeiçoadas para a nova interface do RPG Skills (abas Status e Classes)."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Ajuste fino na progressão de armadilhas (Mestre das Armadilhas): a lógica de dano e proteção de aliados ficou isolada e testada de forma mais segura."
      },
      {
       "label": "",
       "text": "Preferências da janela de status e da barra de XP separadas das regras de nível — evita misturar configuração de interface com progressão."
      },
      {
       "label": "",
       "text": "World Stack: pergaminhos de encantamento diferentes não se misturam mais ao organizar o inventário (só empilham se forem o mesmo encantamento)."
      },
      {
       "label": "",
       "text": "Mestre das Relíquias: slots extras não encolhem sozinhos no meio do jogo; ao reduzir slots de propósito, amuletos de todos os presets são recuperados em vez de sumirem."
      },
      {
       "label": "",
       "text": "Textos que estavam fixos em português (bônus de classes, avisos de mineração avançada, nomes de auras) passam pelos arquivos de idioma; adicionado suporte base para coreano."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Continua compatível com o Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Prioridade máxima:",
       "text": "deixe o RPG Skills no topo da lista de mods (acima de todos os outros)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "The game automatically keeps up to 5 copies of your inventory and equipment every 10 minutes while you are online."
      },
      {
       "label": "",
       "text": "Use <strong>/rpgskills restore inventory</strong> to return to the newest copy, or <strong>/rpgskills restore inventory list</strong> to see the saved dates."
      },
      {
       "label": "",
       "text": "Classes tab redesigned: left list with game item icons and level; on the right, current bonuses, an arrow, and what you gain with the next point (including level unlocks); one button to add a point. Only the list scrolls."
      },
      {
       "label": "",
       "text": "Status tab split in two panels: Magic Manual with character info on the left; Forbidden Spellbook with active bonuses and passives on the right."
      },
      {
       "label": "",
       "text": "On controller, LB/RB switch tabs; the D-pad navigates the list and detail panel."
      },
      {
       "label": "",
       "text": "The RPG Skills window closes automatically when the pause menu (ESC) opens."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Thanks",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "Ideas from <a href=\"https://steamcommunity.com/id/megafrigaa\" target=\"_blank\" rel=\"noopener\">MegaFriga</a> were refined and shaped into the new RPG Skills UI (Status and Classes tabs)."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Trap Master damage/ally protection logic is isolated and tested more safely."
      },
      {
       "label": "",
       "text": "Status window and XP bar preferences are separated from level rules — UI settings no longer mix with progression."
      },
      {
       "label": "",
       "text": "World Stack: different enchantment scrolls no longer merge when sorting inventory (they only stack if they share the same enchantment)."
      },
      {
       "label": "",
       "text": "Relic Master: extra trinket slots no longer shrink on their own mid-game; when slots are reduced on purpose, trinkets from every equipment preset are recovered instead of vanishing."
      },
      {
       "label": "",
       "text": "Player-facing strings that were hardcoded in Portuguese (class bonus text, advanced vein mining notices, aura names) now use language files; basic Korean locale support added."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Still compatible with Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Maximum priority:",
       "text": "keep RPG Skills at the top of your mod list (above every other mod)."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.2",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 4,
  "pt": {
   "title": "🌟 Atualização 2.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Continua compatível com o Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Prioridade máxima:",
       "text": "deixe o RPG Skills no topo da lista de mods (acima de todos os outros). Isso evita conflito de idioma, patches e lojas de colonos."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Abrir a loja do <strong>Mago</strong> (e outras lojas de colonos com itens especiais) não deve mais fechar o jogo com erro de gerador de item incompatível."
      },
      {
       "label": "",
       "text": "Conferência dos arquivos de idioma: as traduções do mod seguem o idioma escolhido no jogo; o português do Brasil só entra quando o jogo está em pt-BR."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Still compatible with Necesse <strong>1.3.1</strong>."
      },
      {
       "label": "Maximum priority:",
       "text": "keep RPG Skills at the top of your mod list (above every other mod). This avoids language conflicts, patch clashes, and settler shop issues."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Opening the <strong>Mage</strong> shop (and other settler shops with special items) should no longer crash from an incompatible shop item generator."
      },
      {
       "label": "",
       "text": "Language files checked: the mod follows the language selected in-game; Brazilian Portuguese overlays only apply when the game language is pt-BR."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.1",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 5,
  "pt": {
   "title": "🌟 Atualização 2.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatível com o Necesse <strong>1.3.1</strong> (atualização de manutenção do Rust & Romance)."
      },
      {
       "label": "",
       "text": "Continua funcionando com o conteúdo da <strong>1.3.0</strong>; hosts/servidores precisam estar na 1.3.1 junto com o jogo."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "O que mudou no jogo (e no mod)",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "A 1.3.1 do Necesse traz ajustes de balance (abelhas/Hive Scepter, Pyromancy, dano de raiders), correções de crash de settlers/personalidades e melhorias de Story Objectives — tudo isso é do jogo base."
      },
      {
       "label": "",
       "text": "O RPG Skills <strong>não</strong> copia essas armas nem o sistema de Story Objectives; a progressão, classes, settlement e XP seguem como na 2.0."
      },
      {
       "label": "",
       "text": "Confirmação de compat: hooks críticos e assinaturas validados contra o Necesse 1.3.1."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatible with Necesse <strong>1.3.1</strong> (Rust & Romance maintenance update)."
      },
      {
       "label": "",
       "text": "Still works with <strong>1.3.0</strong> content; hosts/servers should update to 1.3.1 with the game."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "What changed in the game (and in the mod)",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "Necesse 1.3.1 brings balance tweaks (bee/Hive Scepter, Pyromancy, raider damage), settler/personality crash fixes, and Story Objective improvements — all base-game."
      },
      {
       "label": "",
       "text": "RPG Skills does <strong>not</strong> copy those weapons or Story Objectives; progression, classes, settlement, and XP stay as in 2.0."
      },
      {
       "label": "",
       "text": "Compatibility confirmed: critical hooks and signatures validated against Necesse 1.3.1."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "2.0",
  "tag": "major",
  "tagClass": "major",
  "tagKey": "changelog.tag.major",
  "total": 18,
  "pt": {
   "title": "🌟 Atualização 2.0 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Continua compatível com o Necesse <strong>1.3.0</strong> (Rust & Romance)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Mestre dos Reinos nível 5</strong>: força Qualidade de Vida Unrivaled nos colonos, bloqueia greve por humor e triplica o XP das tarefas do assentamento (com limite por minuto)."
      },
      {
       "label": "",
       "text": "Settlers com <strong>6 ou mais personalidades</strong> rendem XP de settlement extra."
      },
      {
       "label": "",
       "text": "A <strong>Aura de Liderança</strong> fica mais forte em colonos com personalidade de combate alinhada à sua classe (Warrior/Ranger/Magician/Summoner)."
      },
      {
       "label": "",
       "text": "A aba Status mostra o QoL médio do assentamento e se o compartilhamento de XP de time está ligado."
      },
      {
       "label": "",
       "text": "A <strong>Floresta Carbonizada</strong> passa a ter XP de zona próprio (não conta mais como “outro bioma” genérico)."
      },
      {
       "label": "",
       "text": "O bioma de superfície do <strong>Scrapyard</strong> deixa de usar o mesmo XP da incursão Scrapyard (incursão continua mais forte)."
      },
      {
       "label": "",
       "text": "Colonos em <strong>recreation</strong> (olhar o mar, conversar, música, etc.) dão um pouco de XP de assentamento, com limite diário."
      },
      {
       "label": "",
       "text": "Colonos <strong>Fastworker</strong> e <strong>Gardener</strong> aceleram expedições um pouco (com teto; Voyager continua só no efeito vanilla)."
      },
      {
       "label": "",
       "text": "Com <strong>Life Partner</strong> na party de aventura, dá para ligar um micro-bônus de XP de combate e regeneração (desligado por padrão no arquivo de config)."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Novas passivas informativas: Líder do Assentamento, Administração Rica e Especialista de Incursão."
      },
      {
       "label": "",
       "text": "Recrutamento de especialistas e settlers resgatados concede mais XP de settlement."
      },
      {
       "label": "",
       "text": "Filtro de baú reconhece melhor essências novas (cristal / radiada), Ascended Shards e dusts de altar/upgrade."
      },
      {
       "label": "",
       "text": "Divorce Papers e Pretty Bouquet não recebem multiplicador de stack do mod (permanecem stack 1)."
      },
      {
       "label": "",
       "text": "Estações de Upgrade, Salvage e Transmutation não aplicam o multiplicador de stack do mod no contexto delas."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "A <strong>Mutant Hydra</strong> conta como boss no XP de combate; cabeça e pescoço não geram XP extra (um kill = um payout)."
      },
      {
       "label": "",
       "text": "Morte de summons/mounts seus (Makeshift, Junk Mech, abelhas, morcegos, etc.) não gera XP de combate ao dono."
      },
      {
       "label": "",
       "text": "No <strong>controle</strong>, a janela do RPG Skills passa a focar direito os botões de stack e os toggles de passivas/ativas na Loja (o D-pad não troca de aba no meio quando um desses botões está focado)."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 2.0 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Still compatible with Necesse <strong>1.3.0</strong> (Rust & Romance)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "<strong>Realm Master level 5</strong>: forces Unrivaled quality of life on colonists, blocks mood strikes, and triples settlement task XP (with a per-minute cap)."
      },
      {
       "label": "",
       "text": "Settlers with <strong>6+ personalities</strong> grant extra settlement XP."
      },
      {
       "label": "",
       "text": "<strong>Leadership Aura</strong> is stronger on colonists whose combat personality matches your class (Warrior/Ranger/Magician/Summoner)."
      },
      {
       "label": "",
       "text": "The Status tab shows average settlement QoL and whether team XP sharing is on."
      },
      {
       "label": "",
       "text": "The <strong>Charred Forest</strong> now has its own zone XP (no longer treated as a generic “other” surface)."
      },
      {
       "label": "",
       "text": "Scrapyard <strong>surface</strong> biome XP is no longer the same as Scrapyard <strong>incursion</strong> XP (incursion stays stronger)."
      },
      {
       "label": "",
       "text": "Colonists doing <strong>recreation</strong> (gazing, chatting, music, etc.) grant a little settlement XP, with a daily cap."
      },
      {
       "label": "",
       "text": "<strong>Fastworker</strong> and <strong>Gardener</strong> colonists speed up expeditions a bit (capped; Voyager stays vanilla-only)."
      },
      {
       "label": "",
       "text": "With a <strong>Life Partner</strong> in the adventure party, you can enable a tiny combat XP and regen bonus (off by default in the config file)."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "New informational passives: Settlement Leader, Rich Administration, and Incursion Specialist."
      },
      {
       "label": "",
       "text": "Recruiting specialists and rescued settlers grants more settlement XP."
      },
      {
       "label": "",
       "text": "Chest filters better recognize new essences (crystal / radiated), Ascended Shards, and altar/upgrade dusts."
      },
      {
       "label": "",
       "text": "Divorce Papers and Pretty Bouquet are not multiplied by the mod stack upgrade (stay stack 1)."
      },
      {
       "label": "",
       "text": "Upgrade, Salvage, and Transmutation stations do not apply the mod stack multiplier in their station context."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "<strong>Mutant Hydra</strong> counts as a combat XP boss; head/neck parts no longer grant extra XP (one kill = one payout)."
      },
      {
       "label": "",
       "text": "Death of your own summons/mounts (Makeshift, Junk Mech, bees, bats, etc.) no longer grants combat XP to the owner."
      },
      {
       "label": "",
       "text": "On <strong>controller</strong>, the RPG Skills window now properly focuses stack buttons and passive/active toggles on the Shop tab (D-pad no longer switches tabs while one of those buttons is focused)."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.9.4",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 13,
  "pt": {
   "title": "🌟 Atualização 1.9.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatível com o Necesse <strong>1.3.0</strong> (atualização Rust & Romance)."
      },
      {
       "label": "",
       "text": "Ajustes internos para o mod continuar funcionando com as mudanças de assentamento e de loja do jogo."
      },
      {
       "label": "",
       "text": "Textos novos do Necesse 1.3.0 que ainda estavam em inglês no pt-BR do jogo (pets de incursão, romance, personalidades, qualidade de vida, newsletter e mais) passam a aparecer em português pelo RPG Skills — inclusive menus que usam LocalMessage (como Assinar a Newsletter)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "No multijogador, o <strong>XP de combate</strong> é compartilhado com o seu <strong>time</strong> quando vocês estão no <strong>mesmo mapa</strong> e <strong>perto um do outro</strong> (padrão: 24 tiles). Se a invocação (ou o golpe) de um jogador mata o inimigo, os outros do time próximos também ganham XP."
      },
      {
       "label": "",
       "text": "Dá para <strong>ligar ou desligar</strong> esse compartilhamento e <strong>ajustar o raio</strong> no arquivo de configuração de progressão do mod."
      },
      {
       "label": "",
       "text": "Cada jogador do time recebe o XP calculado para o <strong>próprio nível</strong> (e o próprio buff de XP, se tiver)."
      },
      {
       "label": "",
       "text": "Quem não está em time, está longe, ou está em outro mapa/ilha, continua ganhando XP só das próprias kills."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "A mensagem de boas-vindas passa a mostrar a <strong>versão correta</strong> do mod (em vez de ficar em 1.0)."
      },
      {
       "label": "",
       "text": "Os ícones de filtro do baú voltam a aparecer normalmente (sem o quadrado vermelho)."
      },
      {
       "label": "",
       "text": "O piso de felicidade do <strong>Mestre dos Reinos</strong> volta a ser aplicado corretamente nos settlers (o jogo mudou a forma de calcular felicidade)."
      },
      {
       "label": "",
       "text": "Descontos de loja/expedição do assentamento voltam a ser aplicados na abertura do menu do settler."
      },
      {
       "label": "",
       "text": "XP de combate na nova incursion <strong>Scrapyard</strong> deixa de ser tratado como se fosse a Caverna de Slime."
      },
      {
       "label": "",
       "text": "A Floresta Carbonizada (Charred Forest) deixa de ser contada como floresta comum no cálculo de XP de zona."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.9.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatible with Necesse <strong>1.3.0</strong> (Rust & Romance update)."
      },
      {
       "label": "",
       "text": "Internal fixes so the mod keeps working with settlement and settler shop changes in the base game."
      },
      {
       "label": "",
       "text": "New Necesse 1.3.0 strings that were still English in the game's pt-BR (incursion pets, romance, personalities, quality of life, newsletter, and more) now show in Portuguese through RPG Skills — including LocalMessage menus (such as Subscribe to Newsletter)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "What's new",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "In multiplayer, <strong>combat XP</strong> is shared with your <strong>team</strong> when you are on the <strong>same map</strong> and <strong>near each other</strong> (default: 24 tiles). If one player's summon (or hit) gets the kill, nearby teammates also gain XP."
      },
      {
       "label": "",
       "text": "You can <strong>turn this sharing on/off</strong> and <strong>change the radius</strong> in the mod progression config file."
      },
      {
       "label": "",
       "text": "Each teammate gets XP calculated for their <strong>own level</strong> (and their own XP buff, if any)."
      },
      {
       "label": "",
       "text": "Players not on a team, too far away, or on a different map/island, still only get XP from their own kills."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "The welcome message now shows the <strong>correct mod version</strong> (instead of staying stuck on 1.0)."
      },
      {
       "label": "",
       "text": "Chest filter icons show normally again (no red error square)."
      },
      {
       "label": "",
       "text": "The <strong>Realm Master</strong> happiness floor applies correctly to settlers again (the game changed how happiness is calculated)."
      },
      {
       "label": "",
       "text": "Settlement shop/expedition discounts apply again when opening a settler menu."
      },
      {
       "label": "",
       "text": "Combat XP in the new <strong>Scrapyard</strong> incursion is no longer treated like the Slime Cave."
      },
      {
       "label": "",
       "text": "The Charred Forest is no longer counted as a normal forest for zone XP."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.9.3",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 8,
  "pt": {
   "title": "🌟 Atualização 1.9.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Corrigido o <strong>controle</strong> e o atalho de abrir/fechar a janela do RPG Skills: o combo <strong>LB+RB</strong> e a tecla configurada (padrão <strong>K</strong>) voltam a responder de forma estável, sem depender da barra de XP estar ativa."
      },
      {
       "label": "",
       "text": "Com a janela aberta no controle, o <strong>D-pad</strong> troca de aba quando nenhum botão está em foco, <strong>B/Circle</strong> fecha, <strong>A/Cross</strong> confirma o botão em foco e, na aba Loja, <strong>A/X/Y</strong> e <strong>RB</strong> continuam como atalhos rápidos de compra quando nenhum botão está em foco."
      },
      {
       "label": "",
       "text": "Os ombros e o D-pad do jogo base deixam de ficar “presos” pelos atalhos do mod; a limpeza dos binds do controle é refeita quando um controle conecta no meio da sessão."
      },
      {
       "label": "",
       "text": "Atalhos de teclado da loja, minerador de veios avançado, minerador explosivo e reforço de luz continuam ativos no modo teclado/mouse e continuam desligados enquanto o controle está em uso, para não conflitar com o jogo."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills help</strong> volta a mostrar a lista de comandos. Em multiplayer, <strong>set level</strong>, <strong>maxskills</strong> e <strong>reset zero</strong> exigem permissão de admin; <strong>reset points</strong> continua disponível ao jogador (com custo em moedas quando aplicável)."
      },
      {
       "label": "",
       "text": "Fechado um atalho que permitia maximizar nível e classes sem ser admin."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Com <strong>duas ou mais</strong> classes de debuff ativas no mesmo inimigo, o número azul de dano mostra a <strong>soma total</strong> em vez de vários números separados na tela. Com só um debuff de classe, o visual continua igual."
      },
      {
       "label": "",
       "text": "A aba <strong>Classes</strong> voltou a mostrar a descrição completa ao passar o mouse no nome da classe (e no botão <strong>+</strong>), e o grid ficou mais compacto e legível."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.9.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Fixed <strong>controller</strong> and hotkey open/close for the RPG Skills window: the <strong>LB+RB</strong> combo and the bound key (default <strong>K</strong>) respond reliably again, without depending on the XP bar being active."
      },
      {
       "label": "",
       "text": "With the window open on a controller, the <strong>D-pad</strong> switches tabs when no button is focused, <strong>B/Circle</strong> closes, <strong>A/Cross</strong> confirms the focused button, and on the Shop tab <strong>A/X/Y</strong> and <strong>RB</strong> remain quick-buy shortcuts when no button is focused."
      },
      {
       "label": "",
       "text": "Base-game shoulders and D-pad no longer get stuck on mod shortcuts; controller bind cleanup runs again when a controller connects mid-session."
      },
      {
       "label": "",
       "text": "Keyboard hotkeys for the shop, advanced vein miner, explosive miner, and light boost stay active in mouse/keyboard mode and stay disabled while a controller is in use, to avoid conflicts with the base game."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills help</strong> shows the command list again. In multiplayer, <strong>set level</strong>, <strong>maxskills</strong>, and <strong>reset zero</strong> require admin permission; <strong>reset points</strong> stays available to players (with the coin cost when applicable)."
      },
      {
       "label": "",
       "text": "Closed a shortcut that let players max level and classes without admin permission."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "With <strong>two or more</strong> debuff classes active on the same enemy, the blue damage number shows the <strong>combined total</strong> instead of several separate numbers on screen. With only one class debuff, the visual stays the same."
      },
      {
       "label": "",
       "text": "The <strong>Classes</strong> tab shows the full class description again when you hover the class name (and the <strong>+</strong> button), and the grid is more compact and readable."
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.9.2",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 25,
  "pt": {
   "title": "🌟 Atualização 1.9.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Arquivo de configuração de progressão: ajuste multiplicador global de XP, XP fixo do mundo, pena de morte, curva de nível, nível máximo, pontos por classe e custos de reset (pasta de settings do mod)."
      },
      {
       "label": "",
       "text": "Arquivo de configuração de classes: ligue ou desligue classes; as desligadas <strong>não aparecem</strong> no jogo, não recebem pontos novos e não dão bônus."
      },
      {
       "label": "",
       "text": "A passiva <strong>Mestre das Classes</strong> considera só as <strong>classes ativas</strong> (as que estão ligadas na config)."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Janela do RPG Skills com layout mais limpo: menos cortes na lista de classes, scroll mais estável ao trocar de aba e loja com altura correta."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Estabilidade",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Proteção reforçada contra o bug em que <strong>aprender uma classe</strong> podia fazer inimigos causarem só 1 de dano."
      },
      {
       "label": "",
       "text": "Proteção reforçada para <strong>debuffs de classe</strong> em <strong>Cavernídeos</strong> (caçáveis e não hostis)."
      },
      {
       "label": "",
       "text": "Saves de progresso, slots de bugigangas e sincronização entre jogadores ficaram mais seguros e consistentes."
      },
      {
       "label": "",
       "text": "Em multiplayer, ao <strong>sair e entrar de novo</strong>, classes, buff de XP, maestria e slots de bugigangas voltam iguais ao servidor."
      },
      {
       "label": "",
       "text": "Bônus de classe, debuffs e passivas passam por validação mais rígida, reduzindo drift silencioso de fórmulas."
      },
      {
       "label": "",
       "text": "A passiva <strong>Mestre das Classes</strong> continua alcançável no nível máximo (todas as classes ativas no limite)."
      },
      {
       "label": "",
       "text": "Resistências elementais, DOT/burst e combinações de várias classes ativas ficaram mais consistentes."
      },
      {
       "label": "",
       "text": "Ações pela rede (gastar pontos, reset, compras e maxskills) ficam mais protegidas contra pedidos inválidos ou de outro jogador."
      },
      {
       "label": "",
       "text": "Comandos administrativos sensíveis exigem permissão de admin quando for o caso, com rejeição clara para quem não pode usar."
      },
      {
       "label": "",
       "text": "Mais proteção automática contra quebras silenciosas após atualizações do jogo (hooks e itens críticos)."
      },
      {
       "label": "",
       "text": "Slots de bugigangas do jogo base (incluindo itens que sobem o total) continuam separados do bônus do RPG Skills no save e no reload."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Compatibilidade confirmada com <strong>Safe Haven QOL 1.2.0-2.6</strong>: menus e tooltips em <strong>pt-BR</strong>, e o <strong>stack size</strong> do RPG Skills continua mandando sem briga com cosméticos/trinkets do Safe Haven."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Vein mining em área grande, organizar inventário cheio e jogar com <strong>todas as classes no máximo</strong> ficaram mais estáveis, sem travadinhas óbvias no uso normal."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Qualidade",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "O mod passa por validação automática antes de cada atualização, reduzindo o risco de regressões silenciosas."
      },
      {
       "label": "",
       "text": "Mais testes cobrindo save/load, migração de dados e pacotes de rede."
      },
      {
       "label": "",
       "text": "Mais testes automáticos de combate, progressão, pesca, settlement, produção e exploração."
      },
      {
       "label": "",
       "text": "Contrato canônico reforçado: total de classes, pontos e nível máximo não podem divergir sem falhar no CI."
      },
      {
       "label": "",
       "text": "Mais validação automática de pacotes, comandos e sincronização entre cliente e servidor."
      },
      {
       "label": "",
       "text": "Menos risco de estado impossível (como pontos negativos ou gasto sem saldo) passar despercebido."
      },
      {
       "label": "",
       "text": "Organização interna do código reforçada para facilitar manutenção e reduzir regressões em atualizações futuras."
      },
      {
       "label": "",
       "text": "Processo de atualização e checklist de qualidade mais claros antes de cada publicação (incluindo host + client e compatibilidade com outros mods)."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.9.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "New",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Progression config file: tune global XP multiplier, fixed world XP, death penalty, level curve, max level, points per class, and respec costs (mod settings folder)."
      },
      {
       "label": "",
       "text": "Class config file: enable or disable classes; disabled ones <strong>do not appear</strong> in-game, accept no new points, and grant no bonuses."
      },
      {
       "label": "",
       "text": "The <strong>Master of Classes</strong> passive only checks <strong>enabled classes</strong>."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Cleaner RPG Skills window layout: less clipping in the class list, more stable scroll when switching tabs, and a correctly sized shop panel."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Stability",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Stronger protection against the bug where <strong>learning a class</strong> could make enemies deal only 1 damage."
      },
      {
       "label": "",
       "text": "Stronger protection so <strong>class debuffs</strong> also apply to <strong>Cavelings</strong> (huntable, non-hostile)."
      },
      {
       "label": "",
       "text": "Progress saves, trinket slot tracking, and player sync are more reliable and consistent."
      },
      {
       "label": "",
       "text": "In multiplayer, after <strong>disconnect and reconnect</strong>, classes, XP buff, mastery, and trinket slots match the server again."
      },
      {
       "label": "",
       "text": "Class bonuses, debuffs, and passives now go through stricter validation, reducing silent formula drift."
      },
      {
       "label": "",
       "text": "The <strong>Master of Classes</strong> passive remains reachable at max level (all enabled classes maxed)."
      },
      {
       "label": "",
       "text": "Elemental resistances, DOT/burst, and multi-class combinations are more consistent."
      },
      {
       "label": "",
       "text": "Network actions (spending points, resets, purchases, and maxskills) are better protected against invalid or spoofed requests."
      },
      {
       "label": "",
       "text": "Sensitive admin commands require admin permission where applicable, with a clear rejection for players who cannot use them."
      },
      {
       "label": "",
       "text": "Stronger automatic protection against silent breakage after game updates (hooks and critical items)."
      },
      {
       "label": "",
       "text": "Base-game trinket slots (including items that raise the total) stay separated from the RPG Skills bonus across save and reload."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Confirmed compatibility with <strong>Safe Haven QOL 1.2.0-2.6</strong>: menus and tooltips in <strong>pt-BR</strong>, and RPG Skills <strong>stack size</strong> still takes priority without fighting Safe Haven cosmetics/trinkets."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Large-area vein mining, sorting a full inventory, and playing with <strong>all classes maxed</strong> feel more stable, without obvious hitching in normal use."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Quality",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "The mod now goes through automatic validation before each update, reducing silent regressions."
      },
      {
       "label": "",
       "text": "More coverage for save/load, data migration, and network packets."
      },
      {
       "label": "",
       "text": "More automated tests for combat, progression, fishing, settlements, production, and exploration."
      },
      {
       "label": "",
       "text": "Stronger canonical contract: class count, points, and max level cannot drift without failing CI."
      },
      {
       "label": "",
       "text": "More automated validation of packets, commands, and client/server sync."
      },
      {
       "label": "",
       "text": "Lower risk of impossible states (like negative points or spending without balance) slipping through."
      },
      {
       "label": "",
       "text": "Stronger internal code organization to ease maintenance and reduce regressions in future updates."
      },
      {
       "label": "",
       "text": "Clearer update process and quality checklist before each publication (including host + client and third-party mod compatibility)."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.9.1",
  "tag": "fix",
  "tagClass": "fix",
  "tagKey": "changelog.tag.fix",
  "total": 1,
  "pt": {
   "title": "🌟 Atualização 1.9.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "Safe Haven QOL 1.2:",
       "text": "atualizadas as traduções embutidas (menu, flags novas, filtro de lixo, proteção da base, busca de itens, rastreador de missões e tooltips), com <strong>pt-BR</strong> completo."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.9.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "Safe Haven QOL 1.2:",
       "text": "refreshed the bundled locale strings (menu, new flags, trash filter, base protection, item finder, quest tracker, and tooltips), with full <strong>pt-BR</strong>."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.9",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 2,
  "pt": {
   "title": "🌟 Atualização 1.9 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Debuffs de classe (sangramento, fogo, veneno, gelo, etc.) agora também aplicam nos <strong>Cavernídeos</strong>, que no jogo não são hostis mas são caçáveis."
      },
      {
       "label": "",
       "text": "Corrigido bug em que aprender qualquer classe fazia <strong>inimigos causarem só 1 de dano</strong>: ao atualizar o buff de bônus, o modificador de dano recebido era zerado (x0) em vez de voltar ao valor normal (x1)."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.9 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Class debuffs (bleed, fire, poison, frost, etc.) now also apply to <strong>Cavelings</strong>, which are non-hostile but huntable in the base game."
      },
      {
       "label": "",
       "text": "Fixed a bug where learning any class made <strong>enemies deal only 1 damage</strong>: when refreshing the class bonus buff, incoming damage was cleared to x0 instead of the normal x1 identity."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.8",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 11,
  "pt": {
   "title": "🌟 Atualização 1.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Corrigido o piscar da <strong>Lanterna de fogo-fátuo</strong> e de trinkets que emitem luz: o mod deixou de reaplicar os buffs de equipamento em loop curto, o que fazia o item e a animação sumirem e voltarem perto do personagem."
      },
      {
       "label": "",
       "text": "Luz de trinkets luminosos (como o <strong>Cinto brilhante</strong>) e o reforço da passiva <strong>Ruína da Escuridão</strong> agora só entram em ação quando o trinket está <strong>equipado e com buff ativo</strong>, não só por estar no inventário."
      },
      {
       "label": "",
       "text": "Corrigido o <strong>Mestre das Relíquias</strong> dando slots de bugiganga a mais (ex.: 12 no primeiro ponto ou 255 após reset): o mod não absorve mais o bônus da classe como se fosse progressão vanilla."
      },
      {
       "label": "",
       "text": "Corrigido reset/respec do Mestre das Relíquias removendo só 4 slots em vez do bônus inteiro quando o perfil estava inflado."
      },
      {
       "label": "",
       "text": "Corrigido o uso de itens vanilla que aumentam slots de bugiganga (pendente, bainha, etc.) <strong>apagando acessórios equipados</strong>: o mod agora soma o bônus da classe ao alvo vanilla e recupera trinkets antes de encolher."
      },
      {
       "label": "",
       "text": "Corrigido o alcance de coleta do Mestre das Relíquias <strong>continuar ativo após reset</strong> quando a classe volta a 0 pontos (o buff de classe agora zera o modificador em vez de manter o valor antigo)."
      },
      {
       "label": "",
       "text": "Corrigidos baús com slots <strong>inconsistentes em servidor dedicado</strong>: ao entrar no mundo, o cliente agora pede e recebe o nível real de slots do mundo antes de abrir ou encolher baús (evita perda de itens por tamanho errado)."
      },
      {
       "label": "",
       "text": "Corrigido <strong>rubberband/lag</strong> em LAN e servidor dedicado quando os bônus de classe já estavam estáveis: o mod deixou de reenviar pacotes de vida e mana sem necessidade."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Novo atalho configurável para <strong>ligar/desligar o reforço de luz</strong> de trinkets luminosos (Cinto brilhante, Lanterna de fogo-fátuo, etc.). Com o reforço desligado, vale a luz padrão do jogo; com ele ligado, o mod aplica o alcance e a intensidade reforçados (incluindo o bônus da Ruína da Escuridão). Defina a tecla em Controles do jogo."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "<strong>Suporte a controle</strong> na janela de skills: segure <strong>LB+RB</strong> para abrir/fechar; com a janela aberta use o <strong>D-pad</strong> para trocar abas e navegar, <strong>A/Cross</strong> para confirmar e <strong>B/Circle</strong> para fechar. Na aba Loja, <strong>A/X/Y</strong> compram bônus de XP e <strong>RB</strong> compra mineração explosiva."
      },
      {
       "label": "",
       "text": "Atalhos de teclado para compras na loja continuam só com mouse/teclado; com controle ativo eles ficam desativados para não conflitar com o jogo."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.8 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Fixed flickering on the <strong>Will-o'-wisp lantern</strong> and other light-emitting trinkets: the mod no longer reapplies equipment buffs in a tight loop, which made the item and its animation blink near your character."
      },
      {
       "label": "",
       "text": "Light from luminous trinkets (such as the <strong>Shine belt</strong>) and the <strong>Dark Ruin</strong> passive boost now only apply when the trinket is <strong>equipped with an active buff</strong>, not merely present in inventory."
      },
      {
       "label": "",
       "text": "Fixed <strong>Relic Master</strong> granting too many trinket slots (e.g. 12 on the first point or 255 after reset): the mod no longer treats class bonus slots as vanilla baseline growth."
      },
      {
       "label": "",
       "text": "Fixed Relic Master reset/respec only removing 4 slots instead of the full bonus when the profile baseline was inflated."
      },
      {
       "label": "",
       "text": "Fixed vanilla trinket slot upgrade items <strong>deleting equipped accessories</strong>: the mod now adds the class bonus on top of the vanilla target and recovers trinkets before shrinking."
      },
      {
       "label": "",
       "text": "Fixed Relic Master pickup range <strong>staying active after reset</strong> when the class returns to 0 points (the class buff now clears the modifier instead of keeping the old value)."
      },
      {
       "label": "",
       "text": "Fixed <strong>inconsistent chest slots on dedicated servers</strong>: joining a world now requests and applies the real world chest level before opening or shrinking chests (prevents item loss from wrong sizes)."
      },
      {
       "label": "",
       "text": "Fixed <strong>rubberband/lag</strong> in LAN and dedicated multiplayer when class bonuses were already stable: the mod no longer resends health and mana packets unnecessarily."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "New configurable hotkey to <strong>toggle the light boost</strong> for luminous trinkets (Shine belt, Will-o'-wisp lantern, etc.). With the boost off, vanilla light applies; with it on, the mod uses its reinforced range and intensity (including Dark Ruin). Bind the key in the game Controls menu."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "<strong>Controller support</strong> in the skills window: hold <strong>LB+RB</strong> to open/close; with the window open use the <strong>D-pad</strong> to switch tabs and navigate, <strong>A/Cross</strong> to confirm, and <strong>B/Circle</strong> to close. On the Shop tab, <strong>A/X/Y</strong> buy XP boosts and <strong>RB</strong> buys explosive mining."
      },
      {
       "label": "",
       "text": "Keyboard shop hotkeys remain mouse/keyboard only; they are disabled while using a controller to avoid conflicts with the base game."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.7",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 12,
  "pt": {
   "title": "🌟 Atualização 1.7 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Debuffs elementais: blobs roxo/verde do vanilla removidos; partículas coloridas por tipo (fogo laranja, veneno verde, gelo azul, pesadelo roxo, sangue vermelho) pulsam continuamente enquanto o debuff durar e param ao acabar; dano DoT em <strong>números azuis</strong>."
      },
      {
       "label": "",
       "text": "DoTs de classe agora passam pelo sistema de dano do jogo, exibindo <strong>números azuis</strong> para diferenciar do dano direto, e contando no boneco de treino (DPS Dummy)."
      },
      {
       "label": "",
       "text": "Debuffs de classe passam a funcionar no <strong>boneco de treino</strong>: ao acertar, o debuff é aplicado e o dano contínuo aparece em azul, separado do dano normal do ataque."
      },
      {
       "label": "",
       "text": "Removido dano duplicado dos debuffs vanilla (ex.: sangramento vermelho) — só o DoT do mod escala com a classe e usa feedback azul."
      },
      {
       "label": "",
       "text": "Debuffs elementais voltam a acumular duração ao bater de novo no alvo, até o limite máximo já usado pelo mod."
      },
      {
       "label": "",
       "text": "Roubo de vida, cura ao matar e outras curas diretas do mod mostram um texto verde com o valor recuperado."
      },
      {
       "label": "",
       "text": "O indicador interno de DoT do mod ficou visível na barra de buffs, para saber quando o efeito ainda está ativo."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Com Safe Haven QOL instalado, o RPG Skills passa a incluir as traduções desse mod: menu, flags, economia, grade de construção e demais textos aparecem no idioma do jogo (com pt-BR completo; demais idiomas usam inglês como base)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Corrigido DoTs de classes diferentes se substituírem no mesmo alvo: sangramento, queimadura, veneno, gelo e escuridão agora acumulam separados (ex.: cinco classes no 5 = até 125/s de dano azul)."
      },
      {
       "label": "",
       "text": "Corrigido spam de DPS no boneco de treino: dano contínuo de debuffs agora entra no medidor vanilla (1 leitura por segundo) em vez de gerar vários números azuis e várias contagens separadas."
      },
      {
       "label": "",
       "text": "Compatibilidade Safe Haven QOL 1.2: desativa automaticamente stacks de cosméticos e trinkets desse mod (além de pergaminhos, summons e moedas), para o RPG Skills continuar mandando no stack size."
      },
      {
       "label": "",
       "text": "Corrigido um caso em que debuffs e DoTs não renovavam duração em hits seguintes, mesmo quando o efeito ainda estava ativo."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.7 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Class debuffs: vanilla blob particles removed; color-coded particles (orange fire, green poison, blue frost, purple nightmare, red bleed) pulse continuously while the debuff lasts and stop when it ends; DoT damage in <strong>blue numbers</strong>."
      },
      {
       "label": "",
       "text": "Class DoTs now go through the game's damage system, showing <strong>blue numbers</strong> to tell them apart from direct damage, and counting on the training dummy (DPS Dummy)."
      },
      {
       "label": "",
       "text": "Class debuffs now work on the <strong>training dummy</strong>: hits apply the debuff and ongoing damage shows in blue, separate from normal attack damage."
      },
      {
       "label": "",
       "text": "Removed duplicate vanilla debuff damage (e.g. red bleed ticks) — only the mod's class-scaled DoT runs, with blue feedback."
      },
      {
       "label": "",
       "text": "Elemental debuffs stack duration again when you hit the same target, up to the mod's existing maximum."
      },
      {
       "label": "",
       "text": "Lifesteal, kill heals, and other direct mod heals show green floating text with the amount recovered."
      },
      {
       "label": "",
       "text": "The mod's internal DoT indicator is now visible on the buff bar so you can tell when the effect is still running."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "With Safe Haven QOL installed, RPG Skills now bundles that mod's locale strings: menus, flags, economy, build grid, and other UI text follow your game language (full pt-BR; other languages fall back to English)."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Fixed class DoTs of different types replacing each other on the same target: bleed, burn, poison, frost, and darkness now stack separately (e.g. five classes at 5 = up to 125/s blue damage)."
      },
      {
       "label": "",
       "text": "Fixed DPS spam on the training dummy: debuff DoT now feeds the vanilla DPS meter (one reading per second) instead of spawning many blue numbers and separate counts."
      },
      {
       "label": "",
       "text": "Safe Haven QOL 1.2 compatibility: automatically disables that mod's cosmetic and trinket stacks (along with scrolls, summons, and coins) so RPG Skills remains stack-size authority."
      },
      {
       "label": "",
       "text": "Fixed a case where debuffs and DoTs did not refresh their duration on later hits, even while the effect was still active."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.6",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 9,
  "pt": {
   "title": "🌟 Atualização 1.6 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Melhorada a compatibilidade com <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3739062775\" target=\"_blank\" rel=\"noopener\">Settler Leader Buffs Share</a>."
      },
      {
       "label": "",
       "text": "Colonos agora podem receber uma versão segura dos bônus de classe do líder, sem copiar efeitos feitos apenas para o jogador."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Corrigido um problema em que efeitos passivos do jogador podiam ser reavaliados com frequência demais durante a atualização dos bônus de classe."
      },
      {
       "label": "",
       "text": "Companheiros utilitários, como o Wisp que revela armadilhas, não devem mais ficar desaparecendo e reaparecendo durante o jogo."
      },
      {
       "label": "",
       "text": "O RPG Skills agora evita reenviar o mesmo bônus de classe quando nada mudou no personagem."
      },
      {
       "label": "",
       "text": "Corrigido um travamento crítico ao colocar o primeiro ponto no Mestre das Relíquias."
      },
      {
       "label": "",
       "text": "O bônus de slots do Mestre das Relíquias não deve mais se aplicar várias vezes em sequência e criar espaços demais para bugigangas."
      },
      {
       "label": "",
       "text": "Corrigido um caso em que o mod podia mostrar textos em português ou espanhol para jogadores usando outro idioma. Agora o fallback padrão é inglês."
      },
      {
       "label": "",
       "text": "A descrição no menu de mods agora fica em inglês para ser legível para mais jogadores."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.6 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Improved compatibility with <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3739062775\" target=\"_blank\" rel=\"noopener\">Settler Leader Buffs Share</a>."
      },
      {
       "label": "",
       "text": "Settlers can now receive a safe version of the leader's class bonuses, without copying effects that are meant only for the player."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Fixed an issue where player passive effects could be checked too often while class bonuses were being updated."
      },
      {
       "label": "",
       "text": "Utility companions, such as the trap-revealing Wisp, should no longer disappear and reappear during gameplay."
      },
      {
       "label": "",
       "text": "RPG Skills now avoids resending the same class bonus when nothing changed on the character."
      },
      {
       "label": "",
       "text": "Fixed a critical freeze when placing the first point into Relic Master."
      },
      {
       "label": "",
       "text": "Relic Master's trinket slot bonus should no longer apply several times in a row and create too many trinket slots."
      },
      {
       "label": "",
       "text": "Fixed a case where the mod could show Portuguese or Spanish text to players using another language. The default fallback is now English."
      },
      {
       "label": "",
       "text": "The mod menu description is now in English so more players can read it."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.5",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 15,
  "pt": {
   "title": "🌟 Atualização 1.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Melhorada a restauração dos slots de bugigangas quando o nível ou os pontos do RPG Skills são resetados."
      },
      {
       "label": "",
       "text": "O mod agora reconhece melhor os slots de bugigangas aplicados pelo próprio jogo e por outros mods, evitando que a quantidade fique presa em um valor menor."
      },
      {
       "label": "",
       "text": "Corrigido um caso em que o comando maxskills podia criar slots de bugigangas demais."
      },
      {
       "label": "",
       "text": "Corrigido o reset de pontos e o reset do zero para remover corretamente os slots extras de bugigangas do RPG Skills."
      },
      {
       "label": "",
       "text": "Os slots de bugigangas ganhos por itens do próprio Necesse agora ficam separados dos slots ganhos pelo Mestre das Relíquias."
      },
      {
       "label": "",
       "text": "Melhorada a compatibilidade dos slots extras de baú com diferentes formas de criação dos baús vanilla."
      },
      {
       "label": "",
       "text": "Corrigido o botão de organizar dos baús para juntar melhor stacks iguais nos slots extras."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Adicionada compatibilidade com <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3739062775\" target=\"_blank\" rel=\"noopener\">Settler Leader Buffs Share</a> para compartilhar com colonos os bônus do RPG Skills que funcionam bem em NPCs."
      },
      {
       "label": "",
       "text": "Marcada compatibilidade opcional com <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3731244177\" target=\"_blank\" rel=\"noopener\">Safe Haven QOL</a>."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Adicionada uma opção no arquivo de configuração para permitir mover a barra de XP do RPG Skills."
      },
      {
       "label": "",
       "text": "Quando essa opção estiver ativada, a posição da barra de XP fica salva e não volta sozinha para o lugar automático."
      },
      {
       "label": "",
       "text": "Os bônus de XP 2x, 5x e 10x da loja agora duram 10 minutos."
      },
      {
       "label": "",
       "text": "Administradores agora podem definir ou remover o bônus de XP temporário pelo comando do RPG Skills, sem precisar editar arquivos do servidor manualmente."
      },
      {
       "label": "",
       "text": "Adicionada uma opção no arquivo de configuração para ativar ou desativar a perda de XP ao morrer."
      },
      {
       "label": "",
       "text": "Os arquivos de configuração do RPG Skills ficam em: %APPDATA%\\Necesse\\cfg\\mods\\rpgskills\\settings"
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.5 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Improved trinket slot restoration when RPG Skills level or points are reset."
      },
      {
       "label": "",
       "text": "The mod now better recognizes trinket slots applied by the base game and other mods, preventing the slot count from getting stuck too low."
      },
      {
       "label": "",
       "text": "Fixed a case where the maxskills command could create too many trinket slots."
      },
      {
       "label": "",
       "text": "Fixed point reset and start from zero reset so they correctly remove RPG Skills extra trinket slots."
      },
      {
       "label": "",
       "text": "Trinket slots gained from base Necesse items are now tracked separately from Relic Master slots."
      },
      {
       "label": "",
       "text": "Improved extra chest slot compatibility with different vanilla chest creation paths."
      },
      {
       "label": "",
       "text": "Fixed the chest organize button so matching stacks merge better in extra chest slots."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Added compatibility with <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3739062775\" target=\"_blank\" rel=\"noopener\">Settler Leader Buffs Share</a> to share RPG Skills bonuses that work well on NPCs with settlers."
      },
      {
       "label": "",
       "text": "Marked optional compatibility with <a href=\"https://steamcommunity.com/sharedfiles/filedetails/?id=3731244177\" target=\"_blank\" rel=\"noopener\">Safe Haven QOL</a>."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Quality of Life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Added a config file option to allow moving the RPG Skills XP bar."
      },
      {
       "label": "",
       "text": "When that option is enabled, the XP bar position is saved and no longer snaps back to the automatic position."
      },
      {
       "label": "",
       "text": "The 2x, 5x, and 10x XP shop buffs now last 10 minutes."
      },
      {
       "label": "",
       "text": "Administrators can now set or clear the temporary XP buff through the RPG Skills command, without manually editing server files."
      },
      {
       "label": "",
       "text": "Added a config file option to enable or disable XP loss on death."
      },
      {
       "label": "",
       "text": "RPG Skills config files are stored at: %APPDATA%\\Necesse\\cfg\\mods\\rpgskills\\settings"
      }
     ],
     "cat": "qol"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.4",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 10,
  "pt": {
   "title": "🌟 Atualização 1.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "Controles:",
       "text": "agora é possível abrir e fechar a janela do RPG Skills com o combo <strong>LB + RB</strong> no controle, sem precisar deixar a tela de equipamento aberta."
      },
      {
       "label": "",
       "text": "Os botões LB e RB continuam livres para as ações normais do jogo quando usados separadamente."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Idiomas",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "As traduções de alemão, espanhol, francês, italiano, japonês, holandês, polonês, russo e chinês simplificado foram revisadas para remover textos que ainda apareciam em inglês."
      },
      {
       "label": "",
       "text": "A tradução chinesa foi completada para a interface, loja, classes, passivas, atributos, comandos e filtros de baú."
      },
      {
       "label": "",
       "text": "O RPG Skills agora valida melhor os arquivos de idioma para evitar que uma tradução passe apenas por repetir o texto em inglês."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Corrigido um problema em que jogadores usando controle podiam depender da tela de equipamento aberta para acessar atalhos do RPG Skills."
      },
      {
       "label": "",
       "text": "O nível, XP e progresso de classes agora também são gravados no save do personagem, ajudando a manter o progresso ao trocar de dispositivo quando o save é sincronizado."
      },
      {
       "label": "",
       "text": "Corrigida uma falha rara em que o Mestre das Relíquias podia voltar para 0 por um snapshot de progresso inconsistente, reduzindo slots de trinket e colocando itens equipados em risco."
      },
      {
       "label": "",
       "text": "A reconciliação automática de slots de trinket agora nunca encolhe slots durante ticks normais; reduções de slots ficam restritas a reset/respec explícito."
      },
      {
       "label": "",
       "text": "Compatibilidade com SafeHavenQOL/TorvianQOL 1.3: RPG Skills agora desativa os stacks alterados de pergaminhos de encantamento, itens de invocação de chefes e moedas desse mod para manter o sistema de stack do RPG Skills como autoridade."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.4 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Quality of Life",
     "icon": "🛠️",
     "items": [
      {
       "label": "Controls:",
       "text": "you can now open and close the RPG Skills window with the <strong>LB + RB</strong> controller combo without keeping the equipment screen open."
      },
      {
       "label": "",
       "text": "LB and RB remain available for the game's normal actions when pressed separately."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Languages",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "German, Spanish, French, Italian, Japanese, Dutch, Polish, Russian, and Simplified Chinese translations were reviewed to remove text that was still appearing in English."
      },
      {
       "label": "",
       "text": "The Chinese translation was completed for the interface, shop, classes, passives, attributes, commands, and chest filters."
      },
      {
       "label": "",
       "text": "RPG Skills now validates language files more strictly so a translation cannot pass by only repeating the English text."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "Fixed an issue where controller players could depend on the equipment screen being open to access RPG Skills shortcuts."
      },
      {
       "label": "",
       "text": "Level, XP, and class progress are now also stored in the character save, helping progress carry over between devices when the save is synced."
      },
      {
       "label": "",
       "text": "Fixed a rare case where Relic Master could drop back to 0 from an inconsistent progress snapshot, reducing trinket slots and putting equipped items at risk."
      },
      {
       "label": "",
       "text": "Automatic trinket slot reconciliation no longer shrinks slots during normal ticks; slot reductions are limited to explicit reset/respec actions."
      },
      {
       "label": "",
       "text": "SafeHavenQOL/TorvianQOL 1.3 compatibility: RPG Skills now disables that mod's altered stacks for enchanting scrolls, boss-summon items, and coins so RPG Skills remains the stack-size authority."
      }
     ],
     "cat": "correcao"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.3",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 15,
  "pt": {
   "title": "🌟 Atualização 1.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Mestre das Armadilhas:",
       "text": "nova classe com 5 níveis. Ela aumenta o dano das armadilhas dentro dos assentamentos, reduz o dano de armadilhas fora deles para jogadores e colonos, bloqueia esse dano dentro dos assentamentos e, no nível 5, aplica sangramento nos inimigos atingidos por armadilhas do assentamento."
      },
      {
       "label": "Mestre das Máquinas:",
       "text": "nova classe com 5 níveis. Ela acelera todas as máquinas e faz o combustível durar mais em máquinas que usam combustível."
      },
      {
       "label": "Mestre da Natureza:",
       "text": "nova classe com 5 níveis. Ela acelera plantações, árvores, árvores frutíferas, arbustos com frutinhas e cogumelos dentro dos assentamentos do jogador ou do time."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Cada nível tem tempos definidos para fornalha, prensa de queijo, composteira e moinho. No nível 5, todas elas processam em 2 segundos."
      },
      {
       "label": "",
       "text": "O tronco usado na fornalha dura mais por nível: 80s, 120s, 240s, 360s e 600s."
      },
      {
       "label": "",
       "text": "O crescimento da natureza nos assentamentos fica 25%, 50%, 75%, 100% e 300% mais rápido conforme o nível da classe."
      },
      {
       "label": "",
       "text": "Mestre dos Reinos nível 5 agora libera Administração Eficiente: colonos trabalham mais rápido e expedições levam menos tempo."
      },
      {
       "label": "",
       "text": "Baús expandidos agora têm um painel fixo de filtros por categoria ao lado da grade, ajudando a encontrar consumíveis, materiais, equipamentos e outros itens."
      },
      {
       "label": "",
       "text": "Administradores agora podem ajustar diretamente o limite de slots de baús e o stack do mundo por comando."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Organizar baús grandes agora fica mais leve, reduzindo travadas ao usar o botão ou atalho de organizar."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "O comando maxskills agora atualiza corretamente os bônus aplicados ao jogador, incluindo a tela de estatísticas."
      },
      {
       "label": "",
       "text": "Jogadores com bônus de vida e mana máximas agora entram no mundo já com os valores cheios quando estavam cheios antes."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "Com o Torvians-QoL ativo, os tooltips de sementes, mudas e árvores frutíferas passam a mostrar o tempo de crescimento já considerando o bônus de Mestre da Natureza."
      },
      {
       "label": "",
       "text": "Os itens do jogo que aumentam slots de acessórios agora funcionam corretamente junto com o bônus de Mestre das Relíquias."
      },
      {
       "label": "",
       "text": "O RPG Skills adiciona correções de tradução pt-BR para textos do Necesse que ainda estavam em inglês na versão 1.2.0."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.3 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "New Features",
     "icon": "✨",
     "items": [
      {
       "label": "Trap Master:",
       "text": "new 5-level class. It increases trap damage inside settlements, reduces trap damage outside settlements for players and colonists, blocks that damage inside settlements, and at level 5 makes settlement traps apply bleeding to enemies."
      },
      {
       "label": "Machine Master:",
       "text": "new 5-level class. It speeds up all machines and makes fuel last longer in fueled machines."
      },
      {
       "label": "Nature Master:",
       "text": "new 5-level class. It speeds up crops, trees, fruit trees, berry bushes, and mushrooms inside player or team settlements."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of Life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "Each level has fixed times for forge, cheese press, compost bin, and grain mill. At level 5, all of them process in 2 seconds."
      },
      {
       "label": "",
       "text": "Logs used in the forge last longer by level: 80s, 120s, 240s, 360s, and 600s."
      },
      {
       "label": "",
       "text": "Nature growth inside settlements becomes 25%, 50%, 75%, 100%, and 300% faster by class level."
      },
      {
       "label": "",
       "text": "Realm Master level 5 now unlocks Efficient Administration: colonists work faster and expeditions take less time."
      },
      {
       "label": "",
       "text": "Expanded chests now have a fixed category filter panel beside the grid, making consumables, materials, equipment, and other items easier to find."
      },
      {
       "label": "",
       "text": "Administrators can now directly adjust the chest slot limit and world stack by command."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "",
       "text": "Sorting large chests is now lighter, reducing stutters when using the sort button or shortcut."
      }
     ],
     "cat": "desempenho"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "",
       "text": "The maxskills command now correctly updates the bonuses applied to the player, including the stats screen."
      },
      {
       "label": "",
       "text": "Players with max health and max mana bonuses now enter the world already full when they were full before."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "",
       "text": "With Torvians-QoL enabled, seed, sapling, and fruit tree tooltips now show growth times that include the Nature Master bonus."
      },
      {
       "label": "",
       "text": "The game's trinket slot upgrade items now work correctly alongside the Relic Master bonus."
      },
      {
       "label": "",
       "text": "RPG Skills adds pt-BR translation fixes for Necesse texts that were still in English in version 1.2.0."
      }
     ],
     "cat": "compat"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.2",
  "tag": "new",
  "tagClass": "major",
  "tagKey": "changelog.tag.new",
  "total": 15,
  "pt": {
   "title": "🌟 Atualização 1.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Lançamento",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "A atualização 1.2 está fechada e pronta para jogar."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Novidades",
     "icon": "✨",
     "items": [
      {
       "label": "Mestre Gourmet:",
       "text": "nova classe com 5 níveis. Ela aumenta a duração dos buffs de comida em 25%, 50%, 75%, 100% e 300%; no nível 5, também ativa Barriga Sempre Cheia para comer automaticamente quando a fome fica abaixo de 95%."
      },
      {
       "label": "Mestre da Alquimia:",
       "text": "nova classe com 5 níveis. Ela aumenta a duração dos buffs de poções e do Frasco Fedorento em 25%, 50%, 75%, 100% e 300%; no nível 5, também ativa Auto Poção para usar poções de vida automaticamente quando a vida fica baixa."
      },
      {
       "label": "Mestre do Rancho:",
       "text": "nova classe com 5 níveis. Ela acelera domesticação, procriação e crescimento de filhotes; no nível 5, animais de rancho mortos na zona de criação dropam 5x mais itens."
      },
      {
       "label": "Nível máximo:",
       "text": "aumentado para 150 para acomodar as novas classes."
      },
      {
       "label": "Aura de Liderança:",
       "text": "nova passiva do Mestre dos Reinos no nível 5. Colonos recebem bônus de dano, vida, redução de dano e velocidade de movimento."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Qualidade de vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "Envio rápido para baús:",
       "text": "o raio para enviar itens do inventário aos baús e barris próximos foi aumentado e agora pode ser ajustado na configuração do RPG Skills."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibilidade",
     "icon": "🧩",
     "items": [
      {
       "label": "Torvians QOL:",
       "text": "quando estiver instalado junto, o RPG Skills ajuda a criar e aplicar o arquivo de configuração dele na pasta de mods do Necesse."
      },
      {
       "label": "Torvians QOL 0.9:",
       "text": "o RPG Skills agora completa opções novas do arquivo de configuração sem apagar escolhas já feitas."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Correções",
     "icon": "🐞",
     "items": [
      {
       "label": "Mestre da Riqueza:",
       "text": "Golpe de Ouro agora concede ouro ao acertar inimigos desde o primeiro nível da classe."
      },
      {
       "label": "",
       "text": "O ouro por acerto aumenta com os níveis da classe, chegando a 50 ouro por acerto no nível 5."
      },
      {
       "label": "Montarias:",
       "text": "corrigido um travamento que podia acontecer ao usar montarias enquanto o jogo atualizava bônus do personagem."
      },
      {
       "label": "Estabilidade:",
       "text": "corrigido um travamento que podia acontecer quando a tela de status recebia dados do servidor durante o jogo."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Desempenho",
     "icon": "⚡",
     "items": [
      {
       "label": "Menos travadas:",
       "text": "reduzido trabalho repetido em segundo plano para evitar travadas e quedas fortes de FPS."
      },
      {
       "label": "Mestre do Rancho:",
       "text": "reduzido o trabalho interno feito pelos animais de rancho para evitar pequenas travadas em mundos com muitos mobs."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.2 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Release",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Update 1.2 is closed and ready to play."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "New Features",
     "icon": "✨",
     "items": [
      {
       "label": "Gourmet Master:",
       "text": "new 5-level class. It increases food buff duration by 25%, 50%, 75%, 100%, and 300%; at level 5, it also activates Always Full Belly to automatically eat when hunger drops below 95%."
      },
      {
       "label": "Alchemy Master:",
       "text": "new 5-level class. It increases potion buff duration and Stink Flask duration by 25%, 50%, 75%, 100%, and 300%; at level 5, it also activates Auto Potion to automatically use health potions when health gets low."
      },
      {
       "label": "Ranch Master:",
       "text": "new 5-level class. It speeds up taming, breeding and baby growth; at level 5, ranch animals killed in the husbandry zone drop 5x more items."
      },
      {
       "label": "Max level:",
       "text": "increased to 150 to support the new classes."
      },
      {
       "label": "Leadership Aura:",
       "text": "new Realm Master passive at level 5. Colonists receive bonuses to damage, health, damage reduction and movement speed."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Quality of Life",
     "icon": "🛠️",
     "items": [
      {
       "label": "Quick stack to chests:",
       "text": "the range for sending inventory items to nearby chests and barrels has been increased and can now be adjusted in the RPG Skills config."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Compatibility",
     "icon": "🧩",
     "items": [
      {
       "label": "Torvians QOL:",
       "text": "when installed alongside RPG Skills, RPG Skills helps create and apply its config file in the Necesse mods config folder."
      },
      {
       "label": "Torvians QOL 0.9:",
       "text": "RPG Skills now completes new config options without erasing existing choices."
      }
     ],
     "cat": "compat"
    },
    {
     "heading": "Fixes",
     "icon": "🐞",
     "items": [
      {
       "label": "Wealth Master:",
       "text": "Gold Strike now gives gold when hitting enemies starting from the first class level."
      },
      {
       "label": "",
       "text": "Gold per hit increases with class levels, up to 50 gold per hit at level 5."
      },
      {
       "label": "Mounts:",
       "text": "fixed a freeze that could happen when using mounts while the game updated character bonuses."
      },
      {
       "label": "Stability:",
       "text": "fixed a freeze that could happen when the status screen received server data during gameplay."
      }
     ],
     "cat": "correcao"
    },
    {
     "heading": "Performance",
     "icon": "⚡",
     "items": [
      {
       "label": "Fewer freezes:",
       "text": "reduced repeated background work to avoid freezes and heavy FPS drops."
      },
      {
       "label": "Ranch Master:",
       "text": "reduced the internal work done by ranch animals to avoid small freezes in worlds with many mobs."
      }
     ],
     "cat": "desempenho"
    }
   ],
   "note": "",
   "short": ""
  }
 },
 {
  "version": "1.1",
  "tag": "update",
  "tagClass": "minor",
  "tagKey": "changelog.tag.update",
  "total": 9,
  "pt": {
   "title": "🌟 Atualização 1.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Resumo",
     "icon": "✨",
     "items": [
      {
       "label": "Progressão:",
       "text": "subir de nível agora pede mais XP. O nível 1 precisa de 10.000 XP, o nível 2 precisa de 20.000 XP, e assim por diante."
      },
      {
       "label": "Nível máximo:",
       "text": "para sair do nível 134 e chegar ao nível 135, o jogador precisa de 1.350.000 XP."
      },
      {
       "label": "Reset de pontos:",
       "text": "corrigido um problema em que moedas podiam ser consumidas mesmo quando o jogador não tinha moedas suficientes para resetar. O custo agora é simples: 1.000 moedas por nível do jogador."
      },
      {
       "label": "Loja:",
       "text": "compras que usam moedas e itens ficaram mais seguras. Se faltar item no final da compra, as moedas não devem sumir por engano."
      },
      {
       "label": "Desempenho:",
       "text": "o mod faz menos trabalho repetido durante o jogo, ajudando a reduzir travadas e lag sem mudar as regras das classes."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "O que muda para o jogador",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "A jornada até o nível máximo fica mais longa e mais estável."
      },
      {
       "label": "",
       "text": "Resetar pontos continua cobrando moedas quando houver custo: um personagem no nível 25 paga 25.000 moedas, por exemplo. A cobrança só acontece quando puder ser feita corretamente."
      },
      {
       "label": "",
       "text": "Comandos e botões do menu seguem as mesmas regras de segurança para moedas."
      },
      {
       "label": "",
       "text": "Mundos e personagens antigos continuam funcionando."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Bom jogo!",
   "short": ""
  },
  "en": {
   "title": "🌟 Update 1.1 - RPG Skills 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Summary",
     "icon": "✨",
     "items": [
      {
       "label": "Progression:",
       "text": "leveling now asks for more XP. Level 1 needs 10,000 XP, level 2 needs 20,000 XP, and so on."
      },
      {
       "label": "Max level:",
       "text": "to go from level 134 to level 135, the player needs 1,350,000 XP."
      },
      {
       "label": "Point reset:",
       "text": "fixed an issue where coins could be consumed even when the player did not have enough coins to reset. The cost is now simple: 1,000 coins per player level."
      },
      {
       "label": "Shop:",
       "text": "purchases that use both coins and items are safer. If an item is missing at the final step, coins should not disappear by mistake."
      },
      {
       "label": "Performance:",
       "text": "the mod does less repeated work while playing, helping reduce stutters and lag without changing class rules."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "What changes for players",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "The road to max level is longer and steadier."
      },
      {
       "label": "",
       "text": "Resetting points still charges coins when there is a cost: a level 25 character pays 25,000 coins, for example. The charge only happens when it can be completed correctly."
      },
      {
       "label": "",
       "text": "Commands and menu buttons follow the same coin safety rules."
      },
      {
       "label": "",
       "text": "Old worlds and characters keep working."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Have fun out there!",
   "short": ""
  }
 },
 {
  "version": "1.0",
  "tag": "release",
  "tagClass": "major",
  "tagKey": "changelog.tag.release",
  "total": 47,
  "pt": {
   "title": "🌟 RPG Skills 1.0 - Versão Oficial 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Resumo",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "O RPG Skills chegou à sua <strong>versão oficial 1.0</strong>."
      },
      {
       "label": "",
       "text": "As versões anteriores serviram como testes, melhorias, ajustes e aprendizado até o mod chegar neste formato mais completo."
      },
      {
       "label": "",
       "text": "O mod passou por uma <strong>extensa reformulação</strong> para ficar mais organizado, mais claro e mais preparado para continuar evoluindo."
      },
      {
       "label": "",
       "text": "Esta versão adiciona uma progressão RPG mais forte ao Necesse, com níveis, XP, pontos de habilidade, classes, atributos, loja e atalhos."
      },
      {
       "label": "",
       "text": "A Loja agora também inclui melhorias globais de slots para baús do mundo."
      },
      {
       "label": "Importante:",
       "text": "é recomendado criar um <strong>novo personagem</strong> para jogar a versão 1.0 corretamente."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Novo Começo",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "A versão 1.0 reorganiza a base do RPG Skills e marca uma nova fase do mod."
      },
      {
       "label": "",
       "text": "Personagens antigos podem não representar bem a progressão atual, porque o sistema mudou bastante."
      },
      {
       "label": "",
       "text": "Para evitar progresso estranho, pontos fora do lugar ou bônus antigos misturados, começa com um novo personagem."
      },
      {
       "label": "",
       "text": "A ideia é que a experiência da versão 1.0 seja limpa, equilibrada e feita para crescer desde o início."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "Progressão RPG",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "Agora o personagem evolui com <strong>níveis</strong>, <strong>XP</strong> e <strong>pontos de habilidade</strong>."
      },
      {
       "label": "",
       "text": "Você ganha XP jogando normalmente: derrotando inimigos, enfrentando chefes, minerando, colhendo, pescando, plantando, explorando e interagindo com assentamentos."
      },
      {
       "label": "",
       "text": "Ao subir de nível, você ganha pontos para investir nas classes."
      },
      {
       "label": "",
       "text": "A progressão dá mais motivo para continuar jogando no mesmo personagem e sentir evolução real ao longo do mundo."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Classes e Builds",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "O sistema de classes foi reconstruído com <strong>27 classes</strong>."
      },
      {
       "label": "",
       "text": "As classes cobrem vários estilos: corpo a corpo, à distância, magia, invocação, sobrevivência, defesa, mobilidade, mineração, pesca, loot, ouro, construção, trinkets e assentamentos."
      },
      {
       "label": "",
       "text": "Cada classe fortalece uma parte diferente da gameplay, permitindo montar builds do seu jeito."
      },
      {
       "label": "",
       "text": "Algumas classes também liberam efeitos especiais, como visão, mineração em veios, efeitos elementais, cura, defesa, mobilidade e bônus de utilidade."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Interface Nova",
     "icon": "🎨",
     "items": [
      {
       "label": "",
       "text": "A janela do RPG Skills foi organizada em três abas principais."
      },
      {
       "label": "Status:",
       "text": "acompanha nível, XP, pontos livres e informações gerais do personagem."
      },
      {
       "label": "Classes:",
       "text": "mostra as classes e permite investir os pontos de habilidade."
      },
      {
       "label": "Loja:",
       "text": "reúne bônus temporários de XP, melhorias de stack do mundo e slots extras para baús."
      },
      {
       "label": "",
       "text": "O atalho padrão para abrir e fechar a janela é <strong>K</strong>."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "Loja e Qualidade de Vida",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "A Loja permite comprar bônus temporários de XP para acelerar a evolução."
      },
      {
       "label": "",
       "text": "Também permite melhorar o stack do mundo, ajudando na organização e no farm."
      },
      {
       "label": "",
       "text": "Agora também é possível comprar slots extras para baús: cada compra adiciona <strong>+10 slots</strong>, começando em <strong>5.000 moedas</strong>, até o limite de <strong>400 slots</strong>."
      },
      {
       "label": "",
       "text": "Baús grandes usam rolagem na interface para manter os slots acessíveis."
      },
      {
       "label": "",
       "text": "A Loja também tem reset de slots de baú para voltar ao padrão de 40 slots."
      },
      {
       "label": "",
       "text": "Antes de resetar, remova os itens dos slots extras. O mod tenta jogar esses itens no chão ao redor do baú, mas não há reembolso de moedas e ainda pode haver risco de perda."
      },
      {
       "label": "",
       "text": "A Loja agora também tem a habilidade <strong>Minerador Explosivo</strong>, comprada por jogador."
      },
      {
       "label": "",
       "text": "Minerador Explosivo exige <strong>Mestre das Cavernas nível 5</strong> para comprar e para usar. Se os pontos forem resetados e o requisito cair, ela fica bloqueada até voltar ao nível certo."
      },
      {
       "label": "",
       "text": "Ao ativar pelo atalho configurável, minerar com qualquer picareta quebra blocos ao redor com efeito de explosão, sem machucar jogadores ou mobs e sem dar XP nas quebras extras."
      },
      {
       "label": "",
       "text": "A habilidade só funciona com picaretas, respeita o poder da picareta usada e tem limites internos para evitar travamentos em áreas muito cheias."
      },
      {
       "label": "",
       "text": "Ela não funciona junto com o modo avançado do Minerador de Veios."
      },
      {
       "label": "",
       "text": "Existem atalhos configuráveis para bônus de XP 2x, 5x e 10x."
      },
      {
       "label": "",
       "text": "O Mestre das Cavernas também libera o Minerador de Veios para melhorar a mineração."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Comandos Visíveis",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "<strong>/rpgskills set level <1-135></strong>: define o nível do jogador e zera a experiência atual."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills maxskills</strong>: coloca o jogador no nível máximo e maximiza todas as classes."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills reset points</strong>: devolve os pontos de classe, cobrando o custo correto quando necessário."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills reset zero</strong>: zera o progresso completo e devolve moedas de reset."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "O Que Mudou na Ideia do Mod",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "O RPG Skills deixou de ser apenas um conjunto de testes e bônus soltos."
      },
      {
       "label": "",
       "text": "Agora ele funciona como uma camada RPG completa para Necesse."
      },
      {
       "label": "",
       "text": "O foco é dar mais profundidade para o personagem sem remover o estilo original do jogo."
      },
      {
       "label": "",
       "text": "Explorar, lutar, minerar, pescar, construir e cuidar do mundo agora alimenta uma progressão maior."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Aviso Final",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "Cria um novo personagem para aproveitar melhor a versão 1.0."
      },
      {
       "label": "",
       "text": "Começa em um mundo novo se quiser sentir a progressão do zero."
      },
      {
       "label": "",
       "text": "As versões antigas ajudaram a testar e melhorar o caminho; a 1.0 é o ponto de partida oficial."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Obrigado por jogar RPG Skills. Boa aventura! ⚔️",
   "short": "RPG Skills 1.0 - Versão Oficial"
  },
  "en": {
   "title": "🌟 RPG Skills 1.0 - Official Release 🌟",
   "intro": "",
   "sections": [
    {
     "heading": "Summary",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "RPG Skills has reached its <strong>official 1.0 release</strong>."
      },
      {
       "label": "",
       "text": "Previous versions worked as tests, improvements, adjustments, and learning steps until the mod reached this more complete form."
      },
      {
       "label": "",
       "text": "The mod went through an <strong>extensive rework</strong> to become cleaner, clearer, and better prepared for future updates."
      },
      {
       "label": "",
       "text": "This version adds stronger RPG progression to Necesse, with levels, XP, skill points, classes, attributes, a shop, and hotkeys."
      },
      {
       "label": "",
       "text": "The Shop now also includes global chest slot upgrades for the world."
      },
      {
       "label": "Important:",
       "text": "it is recommended to create a <strong>new character</strong> to play version 1.0 properly."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "A Fresh Start",
     "icon": "✨",
     "items": [
      {
       "label": "",
       "text": "Version 1.0 reorganizes the foundation of RPG Skills and marks a new phase for the mod."
      },
      {
       "label": "",
       "text": "Old characters may not represent the current progression well, because the system changed a lot."
      },
      {
       "label": "",
       "text": "To avoid strange progress, misplaced points, or old bonuses mixed in, start with a new character."
      },
      {
       "label": "",
       "text": "The goal is for version 1.0 to feel clean, balanced, and made to grow from the beginning."
      }
     ],
     "cat": "novo"
    },
    {
     "heading": "RPG Progression",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "Your character now progresses with <strong>levels</strong>, <strong>XP</strong>, and <strong>skill points</strong>."
      },
      {
       "label": "",
       "text": "You earn XP by playing normally: defeating enemies, fighting bosses, mining, harvesting, fishing, planting, exploring, and interacting with settlements."
      },
      {
       "label": "",
       "text": "When you level up, you gain points to invest in classes."
      },
      {
       "label": "",
       "text": "Progression gives you more reasons to keep playing the same character and feel real growth across the world."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "Classes and Builds",
     "icon": "⚔️",
     "items": [
      {
       "label": "",
       "text": "The class system was rebuilt with <strong>27 classes</strong>."
      },
      {
       "label": "",
       "text": "Classes cover many styles: melee, ranged, magic, summons, survival, defense, mobility, mining, fishing, loot, gold, building, trinkets, and settlements."
      },
      {
       "label": "",
       "text": "Each class strengthens a different part of gameplay, letting you build your character your way."
      },
      {
       "label": "",
       "text": "Some classes also unlock special effects such as vision, vein mining, elemental effects, healing, defense, mobility, and utility bonuses."
      }
     ],
     "cat": "classes"
    },
    {
     "heading": "New Interface",
     "icon": "🎨",
     "items": [
      {
       "label": "",
       "text": "The RPG Skills window is organized into three main tabs."
      },
      {
       "label": "Status:",
       "text": "tracks level, XP, free points, and general character information."
      },
      {
       "label": "Classes:",
       "text": "shows classes and lets you spend skill points."
      },
      {
       "label": "Shop:",
       "text": "brings together temporary XP bonuses, world stack upgrades, and extra chest slots."
      },
      {
       "label": "",
       "text": "The default shortcut to open and close the window is <strong>K</strong>."
      }
     ],
     "cat": "interface"
    },
    {
     "heading": "Shop and Quality of Life",
     "icon": "🛠️",
     "items": [
      {
       "label": "",
       "text": "The Shop lets you buy temporary XP bonuses to speed up progression."
      },
      {
       "label": "",
       "text": "It also lets you improve world stack size, helping with farming and storage."
      },
      {
       "label": "",
       "text": "You can now buy extra chest slots: each purchase adds <strong>+10 slots</strong>, starting at <strong>5,000 coins</strong>, up to <strong>400 slots</strong>."
      },
      {
       "label": "",
       "text": "Large chests use scrolling in the interface to keep slots accessible."
      },
      {
       "label": "",
       "text": "The Shop also has a chest slot reset option to return chests to the default 40 slots."
      },
      {
       "label": "",
       "text": "Before resetting, remove items from extra slots. The mod tries to drop those items on the ground around the chest, but coins are not refunded and there may still be a risk of losing something."
      },
      {
       "label": "",
       "text": "The Shop now also has the <strong>Explosive Miner</strong> ability, bought per player."
      },
      {
       "label": "",
       "text": "Explosive Miner requires <strong>Cavern Master level 5</strong> to buy and to use. If points are reset and the requirement drops, it stays blocked until the requirement is met again."
      },
      {
       "label": "",
       "text": "When activated with its configurable hotkey, mining with any pickaxe breaks nearby blocks with an explosion effect, without hurting players or mobs and without giving XP from extra breaks."
      },
      {
       "label": "",
       "text": "The ability only works with pickaxes, respects the power of the pickaxe used and has internal limits to avoid freezes in very crowded areas."
      },
      {
       "label": "",
       "text": "It does not work together with Advanced Vein Miner mode."
      },
      {
       "label": "",
       "text": "There are configurable hotkeys for 2x, 5x, and 10x XP bonuses."
      },
      {
       "label": "",
       "text": "Cavern Master also unlocks Vein Miner to improve mining."
      }
     ],
     "cat": "qol"
    },
    {
     "heading": "Visible Commands",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "<strong>/rpgskills set level <1-135></strong>: sets the player level and clears current experience."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills maxskills</strong>: sets the player to max level and maxes every class."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills reset points</strong>: refunds class points, charging the correct cost when needed."
      },
      {
       "label": "",
       "text": "<strong>/rpgskills reset zero</strong>: fully resets progression and refunds reset coins."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "What Changed in the Mod's Direction",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "RPG Skills is no longer just a set of tests and loose bonuses."
      },
      {
       "label": "",
       "text": "It now works as a complete RPG layer for Necesse."
      },
      {
       "label": "",
       "text": "The focus is to give more depth to your character without removing the original style of the game."
      },
      {
       "label": "",
       "text": "Exploring, fighting, mining, fishing, building, and taking care of the world now feed a larger progression system."
      }
     ],
     "cat": "geral"
    },
    {
     "heading": "Final Notice",
     "icon": "📌",
     "items": [
      {
       "label": "",
       "text": "Create a new character to enjoy version 1.0 properly."
      },
      {
       "label": "",
       "text": "Start in a new world if you want to feel the progression from zero."
      },
      {
       "label": "",
       "text": "Older versions helped test and improve the path; 1.0 is the official starting point."
      }
     ],
     "cat": "geral"
    }
   ],
   "note": "Thank you for playing RPG Skills. Have a great adventure! ⚔️",
   "short": "RPG Skills 1.0 - Official Release"
  }
 }
];
