// Adiciona um "ouvinte" ao evento de 'submit' (envio) do formulário
document.getElementById('form-contato').addEventListener('submit', function(event) {
        
    // previne o comportamento padrão do formulário (recarregar a página)
    event.preventDefault(); 

    // 1. Captura dos valores dos campos
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    const statusEnvio = document.getElementById('status-envio');

    // 2. Validação obrigatória dos campos
    if (nome === '' || email === '' || mensagem === '') {
        // Exibe uma mensagem de erro
        statusEnvio.innerHTML = '<p style="color: red;">Erro: Todos os campos são obrigatórios.</p>';
        return; 
    }

    // 3. Validação do formato do e-mail 
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        statusEnvio.innerHTML = '<p style="color: red;">Erro: O formato do e-mail é inválido (ex: usuario@dominio.com).</p>';
        return; // Para a execução
    }

    // 4. Simulação do envio 
    
    // Limpa os campos do formulário
    document.getElementById('form-contato').reset(); 
    
    // Exibe a mensagem de sucesso 
    statusEnvio.innerHTML = '<p style="color: green;">Mensagem enviada com sucesso!</p>';

    //Limpa a mensagem de sucesso após alguns segundos
    setTimeout(() => {
        statusEnvio.innerHTML = '';
    }, 5000); 
});