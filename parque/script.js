// script.js

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if(window.scrollY > 50){
    header.classList.add("rolando");
  }else{
    header.classList.remove("rolando");
  }
});

async function pegarTemperatura(){
  try{
    const latitude = -7.23;
    const longitude = -39.41;
    const resposta = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const dados = await resposta.json();
    const temperatura = dados.current_weather.temperature;
    document.getElementById("temperature").innerHTML = `${temperatura}°C`;
    if(temperatura >= 30){
      document.getElementById("weather").innerHTML = "Muito quente ☀️";
    }
    else if(temperatura >= 22){
      document.getElementById("weather").innerHTML = "Clima agradável 🌤️";
    }
    else{
      document.getElementById("weather").innerHTML = "Clima frio ❄️";
    }

  }catch(erro){
    document.getElementById("weather").innerHTML = "Erro ao carregar clima";
  }

}

pegarTemperatura();
