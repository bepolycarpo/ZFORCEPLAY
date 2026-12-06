const $=id=>document.getElementById(id), panel=$('panel'); const questions=[["Quem utiliza o estilo de três espadas, conhecido como Santoryu?","Roronoa Zoro","Dracule Mihawk","Trafalgar Law","Brook"],["Qual Esfera do Dragão Goku guardava como lembrança de seu avô Gohan?","Quatro estrelas","Uma estrela","Sete estrelas","Três estrelas"],["Qual é o nome da técnica de chute com efeito característica de Tsubasa Ozora?","Drive Shoot","Tiger Shot","Eagle Shot","Fire Shot"],["Qual é o nome da espada de Ichigo Kurosaki?","Zangetsu","Senbonzakura","Hyōrinmaru","Benihime"],["Qual é a especialidade de Nishinoya no vôlei?","Líbero","Levantador","Central","Oposto"],["Qual é o nome do cachorro da família Rockbell em Fullmetal Alchemist?","Den","Black Hayate","Alexander","Ein"],["Qual é a categoria de Nen de Gon?","Reforço","Emissão","Manipulação","Especialização"],["Qual é o nome do mestre de Mob que finge ter poderes psíquicos?","Reigen","Dimple","Teruki","Ritsu"],["Qual instrumento Kaori Miyazono toca?","Violino","Piano","Flauta","Violoncelo"],["Qual é o nome do gato preto que acompanha Kiki?","Jiji","Luna","Happy","Nyanko-sensei"],["Qual é o nome do navio de Spike Spiegel?","Swordfish II","Red Tail","Hammerhead","Bebop"],["Em Trigun, como se chama a arma de enorme poder manifestada pelo braço de Vash?","Angel Arm","Punisher","Dominion","Zangetsu"],["Qual material é usado nas lâminas Nichirin para combater demônios?","Minério que absorve luz solar","Prata pura","Obsidiana comum","Ferro meteórico"],["Qual é o nome da técnica de troca de posição de Todo em Jujutsu Kaisen?","Boogie Woogie","Black Flash","Ratio Technique","Limitless"],["Qual é o nome do espírito que acompanha Yugi no quebra-cabeça do milênio?","Atem","Seto","Bakura","Marik"],["Em Sakura Card Captors, qual guardião tem aparência de um pequeno animal alado amarelo?","Kerberos","Yue","Spinel Sun","Ruby Moon"],["Qual é a profissão de Loid Forger usada como fachada?","Psiquiatra","Professor","Advogado","Engenheiro"],["Qual é o nome da motocicleta falante de Kino?","Hermes","Athena","Apollo","Zeus"],["Qual é o nome da banda de Hitori Gotoh?","Kessoku Band","After School Tea Time","Black Stones","Trapnest"],["Qual jogo Rei Kiriyama pratica profissionalmente?","Shogi","Go","Xadrez","Mahjong"],["Qual é a profissão de Kenzo Tenma?","Neurocirurgião","Detetive","Promotor","Jornalista"],["Qual força policial espacial empregava Jet Black antes de ele virar caçador de recompensas?","ISSP","SEELE","NERV","SERN"],["Quem concede a Lelouch o poder do Geass?","C.C.","Kallen","Shirley","Nunnally"],["Qual é o nome da cidade onde se passa grande parte de Fullmetal Alchemist e fica o comando central?","Central City","Resembool","Liore","Rush Valley"],["Qual irmã de Tanjiro sobrevive ao ataque à família, transformada em demônio?","Nezuko","Kanao","Shinobu","Mitsuri"],["Qual é a comida favorita de Naruto, frequentemente consumida no Ichiraku?","Ramen","Onigiri","Takoyaki","Soba"],["Qual é o nome do robô pilotado por Shinji Ikari no início de Evangelion?","Unidade 01","Unidade 00","Unidade 02","Unidade 03"],["Qual é o nome do gato que vive com a tripulação da Bebop? ","Nenhum: Ein é um cachorro","Luna","Jiji","Happy"],["Qual é a habilidade de Subaru que o faz retornar após morrer?","Retorno pela morte","Geass","Alquimia","Bankai"],["Qual é o nome da irmã de Laios em Delicious in Dungeon?","Falin","Marcille","Izutsumi","Namari"],["Qual é o nome do protagonista de Hajime no Ippo?","Ippo Makunouchi","Joe Yabuki","Baki Hanma","Goro Shigeno"],["Qual é a especialidade de Senku em Dr. Stone?","Ciência","Espadachim","Medicina tradicional","Artes marciais"],["Qual é o nome do rival de Tsubasa conhecido pelo Tiger Shot?","Kojiro Hyuga","Genzo Wakabayashi","Taro Misaki","Jun Misugi"],["Qual é o nome do caderno usado por Light Yagami?","Death Note","Book of Shadows","Grimoire","Future Diary"],["Qual é o nome do irmão de Alphonse Elric?","Edward","Roy","Ling","Alex"],["Qual é a arma característica de Maka Albarn?","Foice","Katana","Lança","Arco"],["Qual é o nome da guilda de Natsu Dragneel?","Fairy Tail","Sabertooth","Blue Pegasus","Lamia Scale"],["Qual é o nome do mestre de Kenshin Himura?","Hiko Seijuro","Saito Hajime","Shishio Makoto","Sagara Sanosuke"],["Qual é o nome da irmã robótica de Astro Boy?","Uran","Cobalt","Atlas","Pluto"],["Qual é o nome do protagonista de Trigun?","Vash the Stampede","Nicholas Wolfwood","Spike Spiegel","Gene Starwind"],["Durante o Exame Chunin, quem enfrenta Rock Lee e revela a defesa automática de areia?","Gaara","Neji","Kankuro","Temari"],["Para ativar a alquimia das chamas, Roy Mustang usa luvas especiais. O que elas produzem?","Faíscas","Gelo","Ácido","Vapor"],["Em One Piece, qual material enfraquece usuários de Akuma no Mi ao reproduzir a energia do mar?","Kairouseki","Adam Wood","Wapometal","Poneglyph"],["Complete a dupla de irmãos: Inuyasha e...","Sesshomaru","Miroku","Koga","Naraku"],["Qual condição permite a Kurapika usar a Chain Jail sem violar seu juramento?","Usá-la apenas contra membros da Trupe Fantasma","Usá-la somente à noite","Estar com Gon por perto","Não usar Nen"],["Em Saint Seiya, qual cavaleiro de ouro é mestre de Shiryu?","Dohko","Mu","Shaka","Aiolia"],["Qual treinador dá nome ao ginásio em que Ippo aprende boxe?","Genji Kamogawa","Mamoru Takamura","Ichiro Miyata","Takeshi Sendo"],["Qual destes NÃO é um dos três Sannin lendários?","Kakashi","Jiraiya","Tsunade","Orochimaru"],["Qual Pokémon acompanha Ash desde o início de sua jornada?","Pikachu","Eevee","Charmander","Squirtle"],["Qual é o nome da técnica de Kenshiro baseada em pontos vitais?","Hokuto Shinken","Nanto Suichoken","Hiten Mitsurugi","Hamon"],["Rock Lee retira seus pesos durante o Exame Chunin. Contra quem ele está lutando?","Gaara","Neji","Sasuke","Dosu"],["Qual destas técnicas de Goku multiplica temporariamente seu poder, mas sobrecarrega seu corpo?","Kaioken","Genki Dama","Kamehameha","Teletransporte"],["No duelo contra Pegasus, qual artefato permite ao vilão ler pensamentos?","Olho do Milênio","Anel do Milênio","Chave do Milênio","Balança do Milênio"],["Seiya, Shiryu, Hyoga e Shun: qual deles veste a armadura de Andrômeda?","Shun","Seiya","Shiryu","Hyoga"],["Complete a associação: Hyuga — Tiger Shot; Tsubasa — ...","Drive Shoot","Eagle Shot","Razor Shot","Fire Shot"],["Qual destes integrantes da Akatsuki utiliza marionetes como principal arma?","Sasori","Deidara","Hidan","Kakuzu"],["Em Death Note, o que Light sacrifica se aceitar o acordo dos olhos de Shinigami?","Metade da vida restante","Todas as memórias","A posse do caderno","A capacidade de escrever"],["Qual integrante dos Chapéus de Palha sonha encontrar o All Blue?","Sanji","Zoro","Usopp","Franky"],["Em Fullmetal Alchemist, qual tabu leva os irmãos Elric a perder partes de seus corpos?","Transmutação humana","Criação de quimeras","Transmutação de ouro","Alquimia das chamas"],["Qual destas habilidades pertence a Killua?","Godspeed","Bungee Gum","Jajanken","Chain Jail"],["Em Bleach, qual destes capitães utiliza Senbonzakura?","Byakuya","Kenpachi","Hitsugaya","Mayuri"],["Em Naruto, qual invocação está associada a Jiraiya?","Sapos","Cobras","Lesmas","Cães"]];const explanations={"Rock Lee retira seus pesos durante o Exame Chunin. Contra quem ele está lutando?":"Gaara enfrenta Lee na fase preliminar.","Qual destas técnicas de Goku multiplica temporariamente seu poder, mas sobrecarrega seu corpo?":"O Senhor Kaio ensina o Kaioken a Goku.","No duelo contra Pegasus, qual artefato permite ao vilão ler pensamentos?":"Pegasus usa o Olho do Milênio.","Seiya, Shiryu, Hyoga e Shun: qual deles veste a armadura de Andrômeda?":"Shun usa as correntes de Andrômeda.","Complete a associação: Hyuga — Tiger Shot; Tsubasa — ...":"O Drive Shoot é a técnica de efeito de Tsubasa.","Qual destes integrantes da Akatsuki utiliza marionetes como principal arma?":"Sasori transforma a arte das marionetes em combate.","Em Death Note, o que Light sacrifica se aceitar o acordo dos olhos de Shinigami?":"O acordo custa metade da expectativa de vida restante.","Qual integrante dos Chapéus de Palha sonha encontrar o All Blue?":"All Blue é o mar lendário desejado por Sanji.","Em Fullmetal Alchemist, qual tabu leva os irmãos Elric a perder partes de seus corpos?":"Eles tentam trazer a mãe de volta.","Qual destas habilidades pertence a Killua?":"Godspeed usa eletricidade para acelerar suas reações.","Em Bleach, qual destes capitães utiliza Senbonzakura?":"Senbonzakura é a zanpakuto de Byakuya.","Em Naruto, qual invocação está associada a Jiraiya?":"Jiraiya tem ligação com o Monte Myoboku."};const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};let audio,timer;const hard=new Set([5,6,11,12,13,17,21,23,37,38,42,44,45,49]);const easy=new Set([0,1,4,8,9,24,25,26,30,33,34,36,43,47,48]);let ytPlayer=null,ytClock=null,ytRound=0,ytLoad=null;function youtubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytLoad) return ytLoad;
  ytLoad = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timeout = setTimeout(fail, 15000);
    function fail() {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('YouTube indisponível'));
    }
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      resolve(window.YT);
    };
    script.onerror = fail;
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.append(script);
  }).catch(error => {
    ytLoad = null;
    throw error;
  });
  return ytLoad;
}
function stop(){ytRound++;clearInterval(ytClock);if(ytPlayer){try{ytPlayer.destroy()}catch{}ytPlayer=null}clearTimeout(timer);if(audio){audio.pause();URL.revokeObjectURL(audio.src);audio=null}}function home(){requestId++;stop();panel.innerHTML='<h2>Escolha seu desafio</h2><p>Anime Quiz, Anime Music e Anime Frame.</p><p>Quiz editorial ZFORCE · técnicas, histórias e personagens.</p>'}let requestId=0;const quizLevels = [
  { value: 'easy', label: 'Recruta Geek (fácil)', points: 100 },
  { value: 'medium', label: 'Veterano Nerd (média)', points: 200 },
  { value: 'hard', label: 'Otaku Lendário (difícil)', points: 300 },
];

const quizHistoryKey = 'zforce.quiz.drawn';
const quizDuplicateAliases = new Map([
  [50, 40], // Gaara enfrenta Rock Lee no Exame Chunin.
  [54, 2], // Drive Shoot é a técnica de Tsubasa.
]);
const quizCanonicalQuestion = new Map(
  [...quizDuplicateAliases].map(([duplicate, original]) => [
    questions[duplicate][0], questions[original][0],
  ])
);

function readQuizHistory() {
  const drawn = JSON.parse(localStorage.getItem(quizHistoryKey) ?? '[]');
  const legacy = JSON.parse(localStorage.getItem('zforce.quiz.seen') ?? '[]');
  if (!Array.isArray(drawn) || !Array.isArray(legacy)) throw new Error('Histórico inválido');
  return new Set([...drawn, ...legacy].map(question => quizCanonicalQuestion.get(question) ?? question));
}

function start() {
  requestId++;
  stop();
  const token = requestId;
  const pools = new Map(quizLevels.map(level => [level.value, []]));
  questions.forEach((question, index) => {
    if (quizDuplicateAliases.has(index)) return;
    const difficulty = hard.has(index) ? 'hard' : easy.has(index) ? 'easy' : 'medium';
    pools.get(difficulty).push(question);
  });

  let score = 0;
  panel.innerHTML = `
    <h2>Anime Quiz</h2>
    <label for="quizLevel">Dificuldade</label>
    <select id="quizLevel"></select>
    <button id="drawQuestion" type="button">Sortear pergunta</button>
    <p id="quizStatus" aria-live="polite"></p>
    <div id="quizRound"></div>
  `;
  const select = $('quizLevel');
  const draw = $('drawQuestion');
  const round = $('quizRound');
  for (const level of quizLevels) {
    const option = document.createElement('option');
    option.value = level.value;
    option.textContent = level.label;
    select.append(option);
  }

  let drawing = false;
  const available = (difficulty, history) =>
    pools.get(difficulty).filter(([question]) => !history.has(question));

  function updateStatus() {
    if (!navigator.locks) {
      $('quizStatus').textContent = 'Abra o quiz em um navegador atualizado para salvar o histórico entre abas.';
      draw.disabled = true;
      return;
    }
    let remaining;
    try {
      remaining = available(select.value, readQuizHistory()).length;
    } catch {
      $('quizStatus').textContent = 'Histórico indisponível. O sorteio está pausado para evitar repetições.';
      draw.disabled = true;
      return;
    }
    if (!remaining) {
      $('quizStatus').textContent = 'Todas as perguntas deste nível já foram sorteadas.';
      draw.disabled = true;
      return;
    }
    $('quizStatus').textContent = `XP ${score} · ${remaining} ${remaining === 1 ? 'pergunta disponível' : 'perguntas disponíveis'} neste nível.`;
    draw.disabled = drawing;
  }

  select.onchange = () => {
    round.replaceChildren();
    updateStatus();
  };
  draw.onclick = async () => {
    if (drawing || draw.disabled) return;
    drawing = true;
    draw.disabled = true;
    const difficulty = select.value;
    select.disabled = true;
    let item;
    try {
      item = await navigator.locks.request(quizHistoryKey, () => {
        if (token !== requestId) return;
        const history = readQuizHistory();
        const pool = available(difficulty, history);
        if (!pool.length) return;
        const selected = pool[Math.floor(Math.random() * pool.length)];
        history.add(selected[0]);
        localStorage.setItem(quizHistoryKey, JSON.stringify([...history]));
        return selected;
      });
    } catch {
      $('quizStatus').textContent = 'Não foi possível salvar o histórico. Nenhuma pergunta foi exibida.';
      return;
    } finally {
      drawing = false;
      select.disabled = false;
    }
    if (token !== requestId) return;
    if (!item) {
      updateStatus();
      return;
    }
    const level = quizLevels.find(level => level.value === difficulty);
    const [question, correct, ...wrong] = item;
    round.innerHTML = '<h2 id="question"></h2><div id="options"></div><p id="feedback" aria-live="polite"></p>';
    $('question').textContent = question;
    const options = $('options');
    for (const answer of shuffle([correct, ...wrong])) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = answer;
      button.onclick = () => {
        if (button.disabled) return;
        if (answer === correct) score += level.points;
        else button.classList.add('wrong');
        for (const option of options.children) {
          option.disabled = true;
          if (option.textContent === correct) option.classList.add('correct');
        }
        const feedback = $('feedback');
        feedback.textContent = (answer === correct ? 'Acertou! ' : 'Resposta: ') + correct;
        if (explanations[question]) feedback.append(document.createTextNode(' — ' + explanations[question]));
        updateStatus();
      };
      options.append(button);
    }
    updateStatus();
  };
  updateStatus();
}
function music(){requestId++;stop();panel.innerHTML='<h2>Desafio musical</h2><p>Selecione arquivos de áudio que você tem autorização para usar. O nome fica oculto até revelar.</p><input id="tracks" type="file" accept="audio/*" multiple><button id="play">Sortear e tocar 15 segundos</button><button id="reveal">Revelar</button><p id="answer" aria-live="polite"></p>';let pool=[],chosen; $('tracks').onchange=e=>{stop();pool=shuffle(Array.from(e.target.files));chosen=null;$('answer').textContent=pool.length+' arquivos disponíveis'};$('play').onclick=async()=>{stop();chosen=pool.pop();if(!chosen){$('answer').textContent='Selecione mais arquivos ou reinicie a seleção.';return}$('answer').textContent='Qual é a música?';audio=new Audio(URL.createObjectURL(chosen));try{await audio.play();timer=setTimeout(()=>audio?.pause(),15000)}catch{$('answer').textContent='Não foi possível reproduzir este arquivo.'}};$('reveal').onclick=()=>{if(chosen){stop();$('answer').textContent=chosen.name}}}function presenterMusicRound(host, track) {
  host.innerHTML = `
    <div class="music-round">
      <div class="music-timer" id="presenterTimer">15.0</div>
      <progress id="presenterProgress" max="15" value="15"></progress>
      <p id="presenterStatus" aria-live="polite">Abra o vídeo na janela do apresentador. Ao começar a música, inicie o cronômetro.</p>
      <a id="presenterVideo" target="_blank" rel="noopener noreferrer">Abrir vídeo no YouTube</a>
      <button id="presenterStart" type="button">Iniciar 15 segundos</button>
      <button id="presenterReveal" type="button">Revelar resposta</button>
      <p id="presenterAnswer" hidden></p>
    </div>`;
  const url = new URL('https://www.youtube.com/watch');
  url.searchParams.set('v', track.video_id);
  $('presenterVideo').href = url.href;
  const start = $('presenterStart');
  const status = $('presenterStatus');
  const clock = $('presenterTimer');
  const progress = $('presenterProgress');

  start.onclick = () => {
    start.disabled = true;
    status.textContent = 'Valendo! Descubra o anime.';
    const deadline = performance.now() + 15000;
    ytClock = setInterval(() => {
      const remaining = Math.max(0, deadline - performance.now()) / 1000;
      clock.textContent = remaining.toFixed(1);
      progress.value = remaining;
      if (!remaining) {
        clearInterval(ytClock);
        status.textContent = 'Tempo encerrado! Pause o vídeo na janela do YouTube.';
      }
    }, 100);
  };
  $('presenterReveal').onclick = () => {
    clearInterval(ytClock);
    start.disabled = true;
    status.textContent = 'Pause o vídeo na janela do YouTube.';
    const answer = $('presenterAnswer');
    answer.textContent = track.anime + ' — ' + (track.original_theme_text || track.title || track.query || '') +
      ' · ' + (track.type === 'opening' ? 'Abertura' : 'Encerramento');
    answer.hidden = false;
  };
}

function embeddedMusicRound(host, track, active) {
  host.innerHTML = `
    <div class="music-round">
      <div class="music-timer" id="musicTimer">15.0</div>
      <progress id="musicProgress" max="15" value="15"></progress>
      <p id="musicState" aria-live="polite">Carregando player do YouTube…</p>
      <div class="music-video" id="musicVideoHost"></div>
      <button id="musicPlay" disabled>Reproduzir trecho</button>
      <button id="musicReveal">Revelar resposta</button>
      <button id="musicExternal">Preparar este vídeo para o modo apresentador</button>
      <p id="musicAnswer" hidden></p>
    </div>`;
  const state = $('musicState'), play = $('musicPlay'), answer = $('musicAnswer');
  const clock = $('musicTimer'), bar = $('musicProgress');
  let finished = false;
  let playbackTimeout;
  const watchPlayback = () => {
    playbackTimeout ??= setTimeout(() => fail('O YouTube não iniciou a reprodução neste player.'), 12000);
  };
  const clearPlaybackWatch = () => {
    clearTimeout(playbackTimeout);
    playbackTimeout = undefined;
  };
  const timeout = setTimeout(() => fail('O player do YouTube demorou a responder.'), 15000);
  function finish(message) {
    finished = true;
    clearTimeout(timeout);
    clearPlaybackWatch();
    clearInterval(ytClock);
    ytPlayer?.pauseVideo?.();
    play.disabled = true;
    state.textContent = message;
  }
  function fail(message) {
    if (!active() || finished) return;
    finish(message + ' Você pode abrir o mesmo vídeo no modo apresentador.');
  }
  $('musicReveal').onclick = () => {
    if (!active()) return;
    if (!finished) finish('Resposta revelada.');
    answer.textContent = track.anime + ' — ' + (track.original_theme_text || track.title || track.query || '');
    answer.hidden = false;
  };
  $('musicExternal').onclick = () => {
    if (!active()) return;
    clearTimeout(timeout);
    clearPlaybackWatch();
    stop();
    presenterMusicRound(host, track);
  };
  play.onclick = () => {
    if (!active() || finished) return;
    watchPlayback();
    ytPlayer?.playVideo();
  };
  const frame = document.createElement('iframe');
  const url = new URL('https://www.youtube.com/embed/' + track.video_id);
  url.search = new URLSearchParams({
    enablejsapi: '1', origin: location.origin, playsinline: '1', autoplay: '0', end: '15',
  }).toString();
  frame.id = 'ytVideo';
  frame.title = 'Player do YouTube';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.src = url.href;
  $('musicVideoHost').append(frame);
  youtubeAPI().then(YT => {
    if (!active() || finished) return;
    ytPlayer = new YT.Player(frame, {events: {
      onReady() {
        if (!active() || finished) return;
        clearTimeout(timeout);
        state.textContent = 'Clique em Reproduzir trecho para começar.';
        play.disabled = false;
      },
      onStateChange({target, data}) {
        if (!active() || finished) return;
        clearInterval(ytClock);
        if (data === YT.PlayerState.ENDED) {
          clock.textContent = '0.0';
          bar.value = 0;
          finish('Tempo encerrado! Qual é o anime?');
        } else if (data === YT.PlayerState.PLAYING) {
          clearPlaybackWatch();
          state.textContent = 'Valendo! Descubra o anime.';
          ytClock = setInterval(() => {
            const remaining = Math.max(0, 15 - target.getCurrentTime());
            clock.textContent = remaining.toFixed(1);
            bar.value = remaining;
            if (remaining <= 0.1) {
              clock.textContent = '0.0';
              bar.value = 0;
              finish('Tempo encerrado! Qual é o anime?');
            }
          }, 100);
        } else if (data === YT.PlayerState.BUFFERING) {
          watchPlayback();
          state.textContent = 'Carregando trecho…';
        }
      },
      onError({data}) {
        const message = {
          100: 'Este vídeo está indisponível.',
          101: 'O dono deste vídeo bloqueou a reprodução fora do YouTube.',
          150: 'O dono deste vídeo bloqueou a reprodução fora do YouTube.',
          153: 'O YouTube não reconheceu a origem do player.',
        }[data];
        fail(message || 'Não foi possível reproduzir este vídeo.');
      },
      onAutoplayBlocked() {
        if (active() && !finished) state.textContent = 'O navegador bloqueou a reprodução. Clique no botão do próprio player.';
      },
    }});
  }).catch(() => fail('Não foi possível carregar o player do YouTube.'));
}

const dubbedOpenings = [
  ["Pokémon","Temos que Pegar","-PlAg8R9TG4"],
  ["Digimon Adventure","Digimon Digitais","HbHLrBg2o8M"],
  ["Yu Yu Hakusho","Sorriso Contagiante","OI5lQg0duhU"],
  ["Os Cavaleiros do Zodíaco","Os Guardiões do Universo","Pj_Tx52sChc"],
  ["Dragon Ball Z","Cha-La Head-Cha-La","yWgWhuN8wc4"],
  ["Dragon Ball GT","Sorriso Resplandecente","SbAzrM95g7c"],
  ["Sakura Card Captors","Abertura brasileira","YMQ2G6uoCPc"],
  ["Sailor Moon","Abertura brasileira","-IRzh9GtNyg"],
  ["Fly, o Pequeno Guerreiro","Abertura brasileira","4gCfysUhQic"],
  ["Beyblade","Abertura brasileira","G1MNHF_rD5Q"],
].map(([anime, title, video_id]) => ({anime, title, video_id, type: 'opening', dubbed: true}));

async function musicOnline(){stop();const token=++requestId;panel.innerHTML='<h2>Anime Music · Catálogo online</h2><p>Carregando aberturas e encerramentos...</p>';let data;try{const res=await fetch('./music-catalog.json',{signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error('HTTP '+res.status);data=await res.json();if(!Array.isArray(data))throw Error('Formato inválido')}catch{if(token!==requestId)return;panel.innerHTML='<h2>Catálogo indisponível</h2><button id="retryMusic">Tentar novamente</button><button id="localMusic">Arquivos autorizados</button>';$('retryMusic').onclick=musicOnline;$('localMusic').onclick=music;return}if(token!==requestId)return;const unique=new Map();
for(const track of data){
  if(!track || !/^[A-Za-z0-9_-]{11}$/.test(track.video_id) ||
     typeof track.anime!=='string' || !track.anime.trim() ||
     !Number.isFinite(track.duration) || track.duration<15 ||
     !['opening','ending'].includes(track.type))continue;
  const previous=unique.get(track.video_id);
  if(!previous || (track.view_count ?? 0)>(previous.view_count ?? 0))unique.set(track.video_id,track);
}
const tracks=shuffle([...unique.values()].filter(track => !dubbedOpenings.some(dubbed => dubbed.video_id === track.video_id)).concat(dubbedOpenings)), used=new Set();
const classic=/^(dragon ball|naruto|saint seiya|yu yu hakusho|yuu yuu hakusho|pokemon|pokémon|digimon|inuyasha|sailor moon|bishoujo senshi sailor moon|cardcaptor sakura|cowboy bebop|neon genesis evangelion|shin seiki evangelion|rurouni kenshin|yu.gi.oh|trigun|captain tsubasa|bleach|death note|fullmetal alchemist)/i;const popular=/^(one piece|kimetsu no yaiba|demon slayer|jujutsu kaisen|shingeki no kyojin|attack on titan|boku no hero academia|my hero academia|chainsaw man|spy.x.family|hunter x hunter|haikyuu|one punch man|mob psycho|black clover|fairy tail|sword art online|tokyo ghoul|blue lock|frieren|sousou no frieren|dandadan|dan da dan|dr. stone|jojo|re:zero|solo leveling|ore dake level up)/i;
const franchise=track=>{
  if (track.dubbed) return 'dubbed:' + track.anime;
  const name=track.anime.toLowerCase().normalize('NFKC');
  return name.match(classic)?.[0] || name.match(popular)?.[0] ||
    name.split(/:\s| season | 2nd | 3rd | 4th /)[0].trim();
};
// Use the dataset's captured YouTube views as a track-level recognition signal.
const category=track=>{
  if (track.dubbed) return 'dubbed';
  const views=track.view_count ?? 0;
  const opening=track.type==='opening';
  if(classic.test(track.anime.trim()) && views >= (opening ? 1000000 : 5000000))return 'classic';
  if(popular.test(track.anime.trim()) && views >= (opening ? 3000000 : 10000000))return 'popular';
  return 'hard';
};
let recent=[];try{const saved=JSON.parse(localStorage.getItem('zforce.music.recent')||'[]');if(Array.isArray(saved))recent=saved}catch{}tracks.sort((a,b)=>Number(recent.includes(a.video_id))-Number(recent.includes(b.video_id)));panel.innerHTML='<h2>Anime Music · YouTube</h2><p id="youtubeAccount"><a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">Conferir conta Premium no YouTube</a> · Use o mesmo perfil do navegador. Se o player do jogo exibir anúncios, abra o mesmo vídeo no modo apresentador.</p><p id="catalogCount"></p><label for="musicCategory">Categoria</label><select id="musicCategory"><option value="classic">Clássicos</option><option value="popular">Mais conhecidos</option><option value="hard">Otaku Supremo</option><option value="dubbed">Aberturas dubladas · PT-BR</option></select><button id="drawTrack">Iniciar desafio</button><div id="trackHost"></div><button id="localMusic">Arquivos autorizados</button><p><a href="https://github.com/nonlooped/anime-op-ed-dataset" target="_blank" rel="noopener noreferrer">Fonte do catálogo</a></p>';const counts=()=>{const eligible=tracks.filter(t=>category(t)===$('musicCategory').value&&!used.has(franchise(t)));$('catalogCount').textContent=new Set(eligible.map(franchise)).size+' rodadas disponíveis nesta categoria'};$('musicCategory').onchange=counts;counts();$('drawTrack').onclick=()=>{const host=$('trackHost');host.replaceChildren();let i=tracks.findIndex(t=>category(t)===$('musicCategory').value&&!used.has(franchise(t)));if(i<0){host.textContent='Fim da rodada. Reinicie o modo para jogar novamente.';return}let t=tracks.splice(i,1)[0];used.add(franchise(t));counts();recent=[...recent.filter(x=>x!==t.video_id),t.video_id].slice(-100);try{localStorage.setItem('zforce.music.recent',JSON.stringify(recent))}catch{}$('drawTrack').textContent='Próxima rodada';const round=++ytRound;clearInterval(ytClock);if(ytPlayer){try{ytPlayer.destroy()}catch{}ytPlayer=null}embeddedMusicRound(host,t,()=>round===ytRound&&token===requestId)
};$('localMusic').onclick=music}async function animeFrame(collection = 'popular', difficulty = 'all') {
  stop();
  const token = ++requestId;
  panel.innerHTML = '<h2>Anime Frame</h2><p>De que anime é essa cena? Responda em voz alta!</p><label for="frameCollection">Coleção</label> <select id="frameCollection"><option value="popular">Animes populares</option><option value="ghibli">Studio Ghibli</option></select> <label id="frameDifficultyLabel" for="frameDifficulty">Nível</label> <select id="frameDifficulty"><option value="all">Todos os níveis</option></select> <button id="frameStart" disabled>Iniciar rodada</button><div id="frameStage" aria-live="polite">Carregando catálogo...</div>';
  const collectionMenu = $('frameCollection');
  const difficultyMenu = $('frameDifficulty');
  collectionMenu.value = collection;
  for (const level of quizLevels) {
    const option = document.createElement('option');
    option.value = level.value;
    option.textContent = level.label;
    difficultyMenu.append(option);
  }
  difficultyMenu.value = difficulty;
  difficultyMenu.hidden = $('frameDifficultyLabel').hidden = collection !== 'popular';
  collectionMenu.onchange = () => animeFrame(collectionMenu.value);
  difficultyMenu.onchange = () => animeFrame(collection, difficultyMenu.value);
  const stage = $('frameStage');
  const button = $('frameStart');
  const active = () => token === requestId;
  let pool;
  try {
    const response = await fetch('./frame-catalog.json', {signal: AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error('Catálogo indisponível');
    const catalog = await response.json();
    const items = catalog.filter(item => (item.collection || 'ghibli') === collection &&
      (difficulty === 'all' || item.difficulty === difficulty));
    pool = shuffle([...new Map(items.map(item => [item.image, item])).values()]);
  } catch {
    if (active()) {
      stage.textContent = 'Não foi possível carregar o catálogo.';
      button.disabled = false;
      button.textContent = 'Tentar novamente';
      button.onclick = () => animeFrame(collection, difficulty);
    }
    return;
  }
  if (!active()) return;
  let previousAnime;
  stage.textContent = pool.length ? pool.length + ' cenas disponíveis.' : 'Ainda não há cenas liberadas para jogar.';
  button.disabled = !pool.length;
  button.onclick = async () => {
    button.disabled = true;
    if (!pool.length) return;
    const index = pool.findIndex(item => item.anime !== previousAnime);
    const [item] = pool.splice(Math.max(index, 0), 1);
    stage.textContent = 'Carregando cena...';
    const image = new Image();
    image.alt = 'Cena misteriosa';
    image.style.cssText = 'width:100%;max-height:55vh;object-fit:contain';
    try {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(reject, 12000);
        image.onload = () => { clearTimeout(timeout); resolve(); };
        image.onerror = () => { clearTimeout(timeout); reject(); };
        image.src = item.image;
      });
    } catch {
      if (!active()) return;
      stage.textContent = pool.length ? 'Cena indisponível. Tente outra rodada.' : 'Sem cenas disponíveis.';
      button.disabled = !pool.length;
      return;
    }
    if (!active()) return;
    previousAnime = item.anime;
    stage.innerHTML = '<div class="music-timer" id="frameClock">20.0</div><progress id="frameBar" max="20" value="20"></progress><div id="frameImage"></div><button id="frameReveal">Revelar resposta</button><h2 id="frameAnswer" hidden></h2>';
    $('frameImage').append(image);
    const clock = $('frameClock');
    const bar = $('frameBar');
    const deadline = performance.now() + 20000;
    function tick() {
      if (!active()) return;
      const remaining = Math.max(0, (deadline - performance.now()) / 1000);
      clock.textContent = remaining.toFixed(1);
      bar.value = remaining;
      clock.style.color = remaining <= 5 ? '#FF2E9A' : '#C8F135';
      if (remaining > 0) timer = setTimeout(tick, 100);
    }
    $('frameReveal').onclick = () => {
      clearTimeout(timer);
      $('frameReveal').disabled = true;
      $('frameAnswer').textContent = item.anime;
      $('frameAnswer').hidden = false;
      if (item.source) {
        const credit = document.createElement('a');
        credit.href = item.source;
        credit.target = '_blank';
        credit.rel = 'noopener noreferrer';
        credit.textContent = 'Fonte da cena';
        stage.append(credit);
      }
      button.textContent = pool.length ? 'Próxima rodada' : 'Todas as cenas foram sorteadas';
      button.disabled = !pool.length;
    };
    tick();
  };
}
function status(){$('status').textContent=navigator.onLine?'Online':'Offline'}window.addEventListener('online',status);window.addEventListener('offline',status);$('quiz').onclick=start;$('music').onclick=musicOnline;$('home').onclick=home;$('frame').onclick=()=>animeFrame();home();status();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.error);