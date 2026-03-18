<script>
    // Seleciona os elementos
    const luminosidadeEl = document.querySelector("h2");
    const temperaturaEl = document.querySelector("h3");
    const umidadeEl = document.querySelector("h4");

    // Função para gerar valores aleatórios dentro de um intervalo
    function gerarValor(min, max) {
        return (Math.random() * (max - min) + min).toFixed(1);
    }

    // Atualiza os valores a cada 1 segundo
    setInterval(() => {
        const luminosidade = gerarValor(0, 100); // % de luminosidade
        const temperatura = gerarValor(15, 35);  // graus Celsius
        const umidade = gerarValor(30, 90);      // % de umidade

        luminosidadeEl.textContent = `Luminosidade: ${luminosidade}%`;
        temperaturaEl.textContent = `Temperatura: ${temperatura}°C`;
        umidadeEl.textContent = `Umidade: ${umidade}%`;
    }, 1000);
</script>
