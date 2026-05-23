import { useState } from 'react';
import './App.css';

// Base de dados expandida: Exatamente 5 casos para cada categoria
const CASOS_MACABROS = [
  // --- CATEGORIA: CRIME FAMOSO (5 Casos) ---
  {
    id: 1,
    titulo: "O Castelinho da Rua Apa",
    local: "São Paulo - SP",
    tipo: "Crime Famoso",
    descricao: "Em 1937, uma tragédia familiar terminou com a morte de dois irmãos e da mãe dentro deste castelo. O crime nunca foi totalmente solucionado e a atmosfera do lugar permanece pesada até hoje.",
    coordenadas: { x: 58.5, y: 77.2 },
    imagem: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=400"
  },
  {
    id: 2,
    titulo: "Máscaras de Chumbo",
    local: "Niterói - RJ",
    tipo: "Crime Famoso",
    descricao: "Em 1966, dois radiotécnicos foram encontrados mortos no Morro do Vintém usando ternos e misteriosas máscaras de chumbo. Ao lado deles, um bilhete enigmático mandava ingerir cápsulas e aguardar um sinal.",
    coordenadas: { x: 67.2, y: 76.5 },
    imagem: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400"
  },
  {
    id: 3,
    titulo: "O Fera de Macabu",
    local: "Conceição de Macabu - RJ",
    tipo: "Crime Famoso",
    descricao: "Manoel da Motta Coqueiro, um rico fazendeiro, foi condenado à forca em 1855 pelo assassinato brutal de uma família. Historiadores apontam que ele era inocente e ele rogou uma praga de 100 anos antes de morrer.",
    coordenadas: { x: 69.5, y: 74.2 },
    imagem: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400"
  },
  {
    id: 4,
    titulo: "Fera da Penha",
    local: "Rio de Janeiro - RJ",
    tipo: "Crime Famoso",
    descricao: "Um dos crimes passionais mais chocantes do século XX ocorridos no Rio de Janeiro em 1960, envolvendo o sequestro e assassinato de uma criança de quatro anos que parou o país pela brutalidade.",
    coordenadas: { x: 65.8, y: 77.8 },
    imagem: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=400"
  },
  {
    id: 5,
    titulo: "O Crime do Poço",
    local: "São Paulo - SP",
    tipo: "Crime Famoso",
    descricao: "Em 1948, um professor de química assassinou sua mãe e irmãs e as escondeu em um poço que cavou no quintal. O local do crime coincide exatamente com o terreno onde anos mais tarde seria erguido o Edifício Joelma.",
    coordenadas: { x: 57.2, y: 78.5 },
    imagem: "https://images.unsplash.com/photo-1555621422-9692440b5015?q=80&w=400"
  },

  // --- CATEGORIA: TRAGÉDIA / ASSOMBRAÇÃO (5 Casos) ---
  {
    id: 6,
    titulo: "O Edifício Joelma",
    local: "São Paulo - SP",
    tipo: "Tragédia / Assombração",
    descricao: "Após o trágico incêndio de 1974, o local ficou marcado por relatos intensos de aparições, vozes nos elevadores e o mistério das 'Treze Almas' que morreram presas e rondam os corredores.",
    coordenadas: { x: 59.8, y: 76.0 },
    imagem: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=400"
  },
  {
    id: 7,
    titulo: "O Teatro Amazonas",
    local: "Manaus - AM",
    tipo: "Tragédia / Assombração",
    descricao: "Funcionários relatam aparições com roupas de época nos camarotes vazios e a lenda do fantasma de um antigo violinista que toca na calada da noite recusando-se a deixar o palco.",
    coordenadas: { x: 27.5, y: 28.2 },
    imagem: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?q=80&w=400"
  },
  {
    id: 8,
    titulo: "Mercado Modelo",
    local: "Salvador - BA",
    tipo: "Tragédia / Assombração",
    descricao: "Os antigos túneis subterrâneos do Mercado, que guardavam mercadorias e escravizados no passado, são assombrados por ecos de gritos, correntes arrastadas e pedidos de socorro vindos do chão.",
    coordenadas: { x: 81.5, y: 49.0 },
    imagem: "https://images.unsplash.com/photo-1590075865003-e48277afd558?q=80&w=400"
  },
  {
    id: 9,
    titulo: "Penitenciária de São Pedro",
    local: "Porto Alegre - RS",
    tipo: "Tragédia / Assombração",
    descricao: "O antigo complexo prisional desativado carrega centenas de relatos de aparições de vultos de uniforme, portas de celas batendo sozinhas e lamentos ecoando pelas alas vazias durante a madrugada.",
    coordenadas: { x: 44.5, y: 92.5 },
    imagem: "https://images.unsplash.com/photo-1555621422-9692440b5015?q=80&w=400"
  },
  {
    id: 10,
    titulo: "Leprosário de São Francisco",
    local: "Belo Horizonte - MG",
    tipo: "Tragédia / Assombração",
    descricao: "Antigo hospital de isolamento para pacientes com hanseníase no século passado. Moradores do entorno relatam névoas frias localizadas e vultos caminhando entre as ruínas dos pavilhões abandonados.",
    coordenadas: { x: 64.0, y: 69.5 },
    imagem: "https://images.unsplash.com/photo-1473163928189-364b2c4e1135?q=80&w=400"
  },

  // --- CATEGORIA: LENDA URBANA / ESPÍRITOS (5 Casos) ---
  {
    id: 11,
    titulo: "Operação Prato",
    local: "Colares - PA",
    tipo: "Lenda Urbana / Espíritos",
    descricao: "Em 1977, a Força Aérea investigou o surgimento de luzes hostis apelidadas de 'Chupa-Chupa'. O fenômeno causava queimaduras físicas reais na população e gerou um gigantesco arquivo secreto militar.",
    coordenadas: { x: 53.5, y: 22.0 },
    imagem: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=400"
  },
  {
    id: 12,
    titulo: "O ET de Varginha",
    local: "Varginha - MG",
    tipo: "Lenda Urbana / Espíritos",
    descricao: "Em 1996, três garotas relataram o avistamento de uma criatura de pele viscosa e olhos vermelhos brilhantes. O caso mobilizou comboios do exército e gerou fortes teorias de acobertamento alienígena.",
    coordenadas: { x: 62.0, y: 72.8 },
    imagem: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=400"
  },
  {
    id: 13,
    titulo: "Noite Oficial dos OVNIs",
    local: "São José dos Campos - SP",
    tipo: "Lenda Urbana / Espíritos",
    descricao: "Em 1986, 21 objetos voadores não identificados foram captados por radares e avistados por pilotos. Caças Mirage da FAB decolaram para perseguição, registrando manobras impossíveis no céu do sudeste.",
    coordenadas: { x: 61.2, y: 75.5 },
    imagem: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=400"
  },
  {
    id: 14,
    titulo: "A Loira do Banheiro",
    local: "Cuiabá - MT",
    tipo: "Lenda Urbana / Espíritos",
    descricao: "Baseado na trágica história real de Maria Augusta. Seu espírito passou a ser invocado em rituais escolares por gerações em banheiros de todo o país, tornando-se o maior folclore urbano nacional.",
    coordenadas: { x: 42.0, y: 59.5 },
    imagem: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400"
  },
  {
    id: 15,
    titulo: "O Chupa-Cabra",
    local: "Guaratuba - PR",
    tipo: "Lenda Urbana / Espíritos",
    descricao: "Nos anos 90, ataques bizarros a rebanhos rurais deixavam animais completamente sem sangue e com perfurações cirúrgicas no pescoço, desencadeando pânico geral e buscas na mata densa.",
    coordenadas: { x: 53.0, y: 81.5 },
    imagem: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=400"
  }
];

export default function App() {
  const [casoSelecionado, setCasoSelecionado] = useState(null);
  const [filtro, setFiltro] = useState('todos');
  const [visaoNoturna, setVisaoNoturna] = useState(false);

  const tocarSomInterferencia = () => {
    const som = new Audio("https://actions.google.com/sounds/v1/science_fiction/glitch.ogg");
    som.volume = 0.3;
    som.play().catch(() => {});
  };

  const tocarSomClique = () => {
    const som = new Audio("https://actions.google.com/sounds/v1/foley/button_click.ogg");
    som.volume = 0.4;
    som.play().catch(() => {});
  };

  const alternarVisaoNoturna = () => {
    const som = new Audio("https://actions.google.com/sounds/v1/science_fiction/alien_hum.ogg");
    som.volume = 0.2;
    som.play().catch(() => {});
    setVisaoNoturna(!visaoNoturna);
  };

  const selecionarCaso = (caso) => {
    tocarSomInterferencia();
    setCasoSelecionado(caso);
  };

  const mudarFiltro = (novoFiltro) => {
    tocarSomClique();
    setFiltro(novoFiltro);
  };

  const casosFiltrados = filterCasos(filtro, CASOS_MACABROS);

  function filterCasos(filtroAtual, listaCompleta) {
    if (filtroAtual === 'todos') return listaCompleta;
    return listaCompleta.filter(c => c.tipo === filtroAtual);
  }

  return (
    <div className={`app-container ${visaoNoturna ? 'modo-radar' : ''}`}>
      <div className="vhs-overlay"></div>
      <div className="linhas-scan"></div>

      <header>
        <div className="topo-controles">
          <button className="botao-radar" onClick={alternarVisaoNoturna}>
            {visaoNoturna ? "DESATIVAR MODO RADAR" : "ATIVAR VISÃO NOTURNA"}
          </button>
        </div>

        <h1 className="titulo-creepy">ARQUIVOS CLASSIFICADOS: BRASIL MACABRO</h1>
        <p className="subtitulo">Terminal de monitoramento de atividades inexplicáveis e ocorrências obscuras</p>
        
        <div className="filtros">
          <button className={filtro === 'todos' ? 'active' : ''} onClick={() => mudarFiltro('todos')}>Todos ({CASOS_MACABROS.length})</button>
          <button className={filtro === 'Crime Famoso' ? 'active' : ''} onClick={() => mudarFiltro('Crime Famoso')}>Crimes (5)</button>
          <button className={filtro === 'Tragédia / Assombração' ? 'active' : ''} onClick={() => mudarFiltro('Tragédia / Assombração')}>Assombrações (5)</button>
          <button className={filtro === 'Lenda Urbana / Espíritos' ? 'active' : ''} onClick={() => mudarFiltro('Lenda Urbana / Espíritos')}>Lendas (5)</button>
        </div>
      </header>

      <main className="conteudo-principal">
        <div className="mapa-container">
          <div className="mapa-brasil">
            {/* Silhueta Geográfica Real do Brasil fiel ao Mapa Mundi */}
            <svg viewBox="0 0 1000 1000" className="svg-mapa">
              <path 
                d="M485,123 L498,118 L530,111 L562,118 L580,128 L605,122 L620,126 L648,145 L690,162 L738,198 L760,205 L778,202 L795,212 L838,245 L860,252 L892,274 L925,301 L932,320 L928,342 L912,365 L895,385 L845,402 L822,418 L808,445 L795,475 L798,505 L782,538 L758,565 L744,592 L725,620 L715,655 L718,690 L705,732 L685,758 L642,782 L610,790 L592,808 L582,832 L568,855 L565,888 L555,905 L540,928 L518,945 L490,950 L468,930 L462,902 L468,875 L458,852 L432,838 L405,832 L392,808 L390,782 L358,745 L328,730 L302,725 L260,718 L242,688 L235,652 L212,628 L170,612 L148,605 L118,542 L112,492 L132,448 L168,405 L175,365 L210,332 L258,312 L310,295 L345,282 L382,248 L395,222 L405,185 L445,148 Z" 
                className="silhueta-brasil" 
              />
            </svg>

            {/* Renderização dos 15 pontos em suas respectivas posições reais */}
            {casosFiltrados.map((caso) => (
              <button
                key={caso.id}
                className={`ponto-interesse ${casoSelecionado?.id === caso.id ? 'ponto-ativo' : ''}`}
                style={{ left: `${caso.coordenadas.x}%`, top: `${caso.coordenadas.y}%` }}
                onClick={() => selecionarCaso(caso)}
                title={caso.titulo}
              >
                <span className="radar-anel"></span>
              </button>
            ))}
          </div>
        </div>

        <div className="painel-detalhes">
          {casoSelecionado ? (
            <div className="documento-caso">
              <div className="carimbo-classificado">PROVA MATERIAL</div>
              <div className="moldura-foto">
                <img src={casoSelecionado.imagem} alt={casoSelecionado.titulo} className="foto-evidencia" />
                <div className="filtro-estatico"></div>
              </div>
              <h2>{casoSelecionado.titulo}</h2>
              <p className="meta-info"><strong>LOCAL:</strong> {casoSelecionado.local}</p>
              <p className="meta-info"><strong>ALVO:</strong> {casoSelecionado.tipo}</p>
              <hr className="divisor-bizarro" />
              <p className="descricao-texto">{casoSelecionado.descricao}</p>
              <button className="botao-fechar" onClick={() => { tocarSomClique(); setCasoSelecionado(null); }}>
                FECHAR DOSSIÊ
              </button>
            </div>
          ) : (
            <div className="aviso-vazio">
              <div className="radar-busca"></div>
              <p className="piscar-lento text-alerta">SCANNER ATIVO: PROCURANDO SINAIS...</p>
              <p style={{fontSize: '0.8rem', color: 'var(--cor-texto-escuro)'}}>
                Malha geográfica está estável. Selecione um ponto de anomalia no mapa.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}