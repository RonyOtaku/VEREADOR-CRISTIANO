document.addEventListener('DOMContentLoaded', function () {
  var calendarEl = document.getElementById('calendar');

  if (!calendarEl) return; // Sai se não houver calendário na página

  // Lista de eventos
  var eventos = [
    { title: 'Reunião com a comunidade', start: '2025-09-10', descricao: 'Reunião aberta para discutir melhorias na cidade.' },
    { title: 'Visita ao bairro', start: '2025-09-15', descricao: 'Visita aos bairros para ouvir a população local.' },
    { title: 'Audiência pública', start: '2025-09-20', descricao: 'Audiência pública para discutir orçamento municipal.' },
    { title: 'Inauguração', start: '2025-09-30', descricao: 'Inauguração da praça central da cidade.' }
  ];

  // Função para formatar a data em pt-BR
  function formatarData(evStart) {
    var partes = evStart.split('-');
    var data = new Date(partes[0], partes[1] - 1, partes[2]);
    return data.toLocaleDateString('pt-BR');
  }

  // Inicializa o FullCalendar
  var calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'pt-br',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    buttonText: {
      today: 'Hoje',
      month: 'Mês',
      week: 'Semana',
      day: 'Dia'
    },
    events: eventos,
    eventDidMount: function(info) {
      info.el.setAttribute('title', info.event.title + '\nData: ' + formatarData(info.event.startStr));
    },
    eventClick: function(info) {
      // Redireciona para agenda.html apenas se não estiver na própria página
      if (!window.location.href.includes('agenda.html')) {
        window.location.href = 'agenda.html';
      }
    },
    datesSet: function(info) {
      atualizarListaEventos(info.start, info.end);
    }
  });

  calendar.render();

  // Atualiza lista de eventos dinâmica (somente se os elementos existirem)
  function atualizarListaEventos(inicioMes, fimMes) {
    var listaContainer = document.getElementById('eventosLista');
    var listaUl = document.getElementById('listaEventos');

    if (!listaContainer || !listaUl) return; // Sai se os elementos não existirem

    listaUl.innerHTML = ''; // limpa a lista

    // Filtra apenas os eventos do mês exibido
    var eventosDoMes = eventos.filter(ev => {
      var partes = ev.start.split('-');
      var data = new Date(partes[0], partes[1] - 1, partes[2]);
      return data >= inicioMes && data < fimMes;
    });

    if (eventosDoMes.length === 0) {
      listaContainer.style.display = 'none'; // esconde se não houver eventos
      return;
    }

    listaContainer.style.display = 'block'; // mostra a caixa
    eventosDoMes.forEach(ev => {
      var li = document.createElement('li');
      li.innerHTML = `<strong>${ev.title}</strong> (${formatarData(ev.start)}): ${ev.descricao}`;
      listaUl.appendChild(li);
    });
  }
});

// Carrossel automático
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-slide");
const totalSlides = slides.length;
const track = document.querySelector(".carousel-track");

function showSlide(index) {
  if (index >= totalSlides) currentSlide = 0;
  else if (index < 0) currentSlide = totalSlides - 1;
  else currentSlide = index;

  const offset = -currentSlide * 100 / totalSlides;
  track.style.transform = `translateX(${offset}%)`;
}

// Botões prev/next
function moveSlide(n) {
  showSlide(currentSlide + n);
}

// Auto slide
setInterval(() => {
  showSlide(currentSlide + 1);
}, 5000); // muda a cada 5s

// Mostrar/esconder botão voltar ao topo
const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    btnTopo.style.display = "block";
  } else {
    btnTopo.style.display = "none";
  }
});

// Ação ao clicar no botão topo
btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});