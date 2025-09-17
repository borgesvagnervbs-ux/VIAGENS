document.addEventListener('DOMContentLoaded', () => {
    const simularBtn = document.getElementById('simularBtn');
    const tipoTransporte = document.getElementById('tipoTransporte');
    const destinoInput = document.getElementById('destino');
    const dataIdaInput = document.getElementById('dataIda');
    const dataVoltaInput = document.getElementById('dataVolta');
    const numeroPessoasInput = document.getElementById('numeroPessoas');

    const resultadoDiv = document.getElementById('resultado');
    const mensagemEspera = document.getElementById('mensagemEspera');
    const detalhesViagemDiv = document.getElementById('detalhesViagem');
    
    const imagemDestino = document.getElementById('imagemDestino');
    const tipoTransporteResultado = document.getElementById('tipoTransporteResultado');
    const destinoResultado = document.getElementById('destinoResultado');
    const datasResultado = document.getElementById('datasResultado');
    const escalasResultado = document.getElementById('escalasResultado');
    const preçoPassagensSpan = document.getElementById('preçoPassagens');
    const preçoHospedagemSpan = document.getElementById('preçoHospedagem');
    const preçoTotalSpan = document.getElementById('preçoTotal');

    // Mapeamento de destinos para URLs de imagens de pontos turísticos mais confiáveis
    const imagensPorDestino = {
        'paris': 'https://picsum.photos/800/300',
        'tokyo': 'https://picsum.photos/800/300',
        'roma': 'https://picsum.photos/800/300'
    };

    simularBtn.addEventListener('click', () => {
        const tipo = tipoTransporte.value;
        const destino = destinoInput.value;
        const dataIda = dataIdaInput.value;
        const dataVolta = dataVoltaInput.value;
        const pessoas = parseInt(numeroPessoasInput.value);
        
        // Converte as datas para objetos Date para comparação
        const dataIdaObj = new Date(dataIda);
        const dataVoltaObj = new Date(dataVolta);

        // --- Adição da validação ---
        if (!destino || !dataIda || !dataVolta || pessoas <= 0) {
            alert('Por favor, preencha todos os campos e insira valores válidos.');
            return;
        }

        if (dataVoltaObj < dataIdaObj) {
            alert('A data de volta não pode ser anterior à data de ida. Por favor, corrija.');
            return;
        }
        // -------------------------

        // Simulação da busca
        mensagemEspera.textContent = 'Buscando os valores mais baratos... Isso pode levar alguns segundos.';
        detalhesViagemDiv.style.display = 'none';
        
        // Simula um atraso para parecer que a busca está acontecendo
        setTimeout(() => {
            let preçoPassagens = 0;
            let preçoHospedagem = 0;
            let numeroEscalas = "Não aplicável";
            const destinoNormalizado = destino.toLowerCase();

            // Lógica para exibir a imagem
            if (imagensPorDestino[destinoNormalizado]) {
                imagemDestino.src = imagensPorDestino[destinoNormalizado];
                imagemDestino.style.display = 'block';
            } else {
                imagemDestino.style.display = 'none';
            }

            // Cálculo dos dias de viagem
            const umDia = 24 * 60 * 60 * 1000; // milissegundos em um dia
            const diasViagem = Math.round(Math.abs((dataVoltaObj - dataIdaObj) / umDia));

            // Valores base de simulação (podem ser alterados)
            const custoPassagemAereaBase = 750;
            const custoPassagemOnibusBase = 120;
            const custoDiariaHotelBase = 100;

            // Simulação de preço e escalas
            if (tipo === 'aereo') {
                preçoPassagens = pessoas * (custoPassagemAereaBase + (Math.random() * 500)); // Preço variável
                
                // Simula o número de escalas com base no destino
                if (destinoNormalizado.includes('nova york') || destinoNormalizado.includes('tóquio') || destinoNormalizado.includes('frança')) {
                    numeroEscalas = Math.floor(Math.random() * 2) + 1; // 1 ou 2 escalas para destinos longos
                } else {
                    numeroEscalas = 0; // Voo direto
                }
            } else {
                preçoPassagens = pessoas * (custoPassagemOnibusBase + (Math.random() * 80));
                numeroEscalas = 0; // Ônibus geralmente não tem "escalas"
            }

            preçoHospedagem = pessoas * diasViagem * (custoDiariaHotelBase + (Math.random() * 50));

            const preçoTotal = preçoPassagens + preçoHospedagem;
            
            // Atualiza o HTML com os resultados simulados
            mensagemEspera.textContent = '';
            detalhesViagemDiv.style.display = 'block';

            tipoTransporteResultado.textContent = tipo === 'aereo' ? 'Aéreo' : 'Ônibus';
            destinoResultado.textContent = destino;
            datasResultado.textContent = `${formatarData(dataIda)} a ${formatarData(dataVolta)} (${diasViagem} dias)`;
            escalasResultado.textContent = numeroEscalas === 0 ? 'Direto' : `${numeroEscalas} escala(s)`;
            
            preçoPassagensSpan.textContent = `R$ ${preçoPassagens.toFixed(2).replace('.', ',')}`;
            preçoHospedagemSpan.textContent = `R$ ${preçoHospedagem.toFixed(2).replace('.', ',')}`;
            preçoTotalSpan.textContent = `R$ ${preçoTotal.toFixed(2).replace('.', ',')}`;

        }, 1500); // 1.5 segundos de "busca" simulada
    });

    // Função auxiliar para formatar a data
    function formatarData(data) {
        const [ano, mes, dia] = data.split('-');
        return `${dia}/${mes}/${ano}`;
    }
});
