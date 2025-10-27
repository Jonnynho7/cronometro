const dataInicio = new Date ('December 9, 2024 09:00:00');

function atualizaCronometro(){
    const agora = new Date()
    const diferenca = agora.getTime() - dataInicio.getTime();

    const segundos = Math.floor(diferenca / 1000)% 60;
    const minutos = Math.floor(diferenca / (1000 * 60)) % 60;
    const horas = Math.floor(diferenca / (1000 * 60 * 60)) % 24;
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const FormatarTempo = (tempo) => tempo.toString().padStart(2, '0');

    const cronometro = document.getElementById('timer');
    cronometro.textContent = `${dias}d ${FormatarTempo(horas)}h ${FormatarTempo(minutos)}m ${FormatarTempo(segundos)}s`
    
}

setInterval(atualizaCronometro, 1000);
atualizaCronometro()