// const nome = document.getElementById('nome');
// const bot = document.getElementById('bot');
// bot.addEventListener('click', () => {
//     alert( `Olá,${nome} ! Seu pedido de agendamento foi 
// enviado com sucesso.`);
// });
document.addEventListener("DOMContentLoaded", () => {
    const N = document.getElementById('nome');

  bot.addEventListener('click', () => {

        const nomeP =  N.value.toLowerCase();

        if(nomeP == 0){
            alert('Insira todas as informações');
        }else{
            alert( `Olá, ${nomeP} ! Seu pedido de agendamento foi enviado com sucesso.`);
        }
    }) // addEvent
}); //DOM