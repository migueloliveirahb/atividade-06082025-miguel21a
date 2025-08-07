document.addEventListener('DOMContentLoaded', function () {
    const botao = document.getElementById('botaoSomar');
  
    botao.addEventListener('click', function () {
      const num1 = document.getElementById('numero1').value;
      const num2 = document.getElementById('numero2').value;
  
      const soma = Number(num1) + Number(num2);
  
      document.getElementById('resultado').textContent = 'Resultado: ' + soma;
    });
  });
  