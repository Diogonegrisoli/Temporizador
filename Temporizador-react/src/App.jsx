import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [minutosConfig, setMinutosConfig] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(minutosConfig * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);
  const [sessaoFinalizada, setSessaoFinalizada] = useState(false);

  // useEffect para gerenciar o intervalo do timer
  useEffect(() => {
    let intervalo = null;

    if (ativo && segundosRestantes > 0) {
      intervalo = setInterval(() => {
        setSegundosRestantes(prev => prev - 1);
      }, 1000);
    } else if (ativo && segundosRestantes === 0) {
      setAtivo(false);
    }

    return () => {
      if (intervalo) clearInterval(intervalo);
    };
  }, [ativo, segundosRestantes]);

  // useEffect para detectar quando o tempo chega a zero
  useEffect(() => {
    if (segundosRestantes === 0 && !sessaoFinalizada) {
      setSessoesCompletas(prev => prev + 1);
      setTempoTotalEstudado(prev => prev + minutosConfig);
      setSessaoFinalizada(true);
    }
  }, [segundosRestantes, minutosConfig, sessaoFinalizada]);

  const iniciar = () => {
    setAtivo(true);
    setSessaoFinalizada(false);
  };

  const pausar = () => {
    setAtivo(false);
  };

  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(minutosConfig * 60);
    setSessaoFinalizada(false);
  };

  const handleChangeMinutos = (e) => {
    const novosMinutos = parseInt(e.target.value) || 0;
    setMinutosConfig(novosMinutos);
    if (!ativo) {
      setSegundosRestantes(novosMinutos * 60);
    }
  };

  // Formatar tempo em MM:SS
  const formatarTempo = (segundos) => {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Determinar cor baseada no tempo restante
  const corAlerta = segundosRestantes < 60 && segundosRestantes > 0 ? 'text-red-500' : 'text-gray-800';
  const fundoAlerta = segundosRestantes < 60 && segundosRestantes > 0 ? 'bg-red-50' : 'bg-white';

  return (
    <div className="container">
      <div className={`timer-card ${fundoAlerta === 'bg-red-50' ? 'alerta' : ''}`}>
        <h1 className="titulo">
          Temporizador de Estudos
        </h1>

        {/* Configuração de tempo */}
        <div className="config-section">
          <label className="label">
            Configurar Tempo (minutos):
          </label>
          <input
            type="number"
            value={minutosConfig}
            onChange={handleChangeMinutos}
            disabled={ativo}
            min="1"
            max="120"
            className="input-minutos"
          />
        </div>

        {/* Display do Timer */}
        <div className="display-section">
          <div className={`display-tempo ${corAlerta === 'text-red-500' ? 'alerta-tempo' : ''}`}>
            {formatarTempo(segundosRestantes)}
          </div>
          {segundosRestantes < 60 && segundosRestantes > 0 && (
            <p className="aviso-alerta">
             Menos de 1 minuto!
            </p>
          )}
          {segundosRestantes === 0 && (
            <p className="aviso-completo">
             Sessão Concluída!
            </p>
          )}
        </div>

        {/* Botões de controle */}
        <div className="botoes-controle">
          <button
            onClick={iniciar}
            disabled={ativo || segundosRestantes === 0}
            className="botao botao-iniciar"
          >
            Iniciar
          </button>
          <button
            onClick={pausar}
            disabled={!ativo}
            className="botao botao-pausar"
          >
            Pausar
          </button>
          <button
            onClick={resetar}
            className="botao botao-resetar"
          >
            Resetar
          </button>
        </div>

        {/* Estatísticas */}
        <div className="estatisticas">
          <h2 className="estatisticas-titulo"> Estatísticas</h2>
          <div className="estatistica-item">
            <span className="estatistica-label">Sessões Completas:</span>
            <span className="estatistica-valor sessoes">{sessoesCompletas}</span>
          </div>
          <div className="estatistica-item">
            <span className="estatistica-label">Tempo Total Estudado:</span>
            <span className="estatistica-valor tempo-total">{tempoTotalEstudado} min</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;