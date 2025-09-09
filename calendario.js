 let festivo_dias=[1,6,1,25,15,1,29,3,6,8,25];
let festivo_mes=[0,0,4,6,7,10,10,11,11,11,11]; 
 
let dia_trabajo = [];
let mes_trabajo = [];
let año_trabajo = [];
let tipo_trabajo = [];
let calendario=1;
let mes1;
let reducciones = []; 
const reduccionOpciones = [
  { fraccion: '1/8', reduccion: 12.5, jornada: 87.5 },
  { fraccion: '1/6', reduccion: 16.66, jornada: 83.33 },
  { fraccion: '1/4', reduccion: 25, jornada: 75 },
  { fraccion: '1/3', reduccion: 33.33, jornada: 66.66 },
  { fraccion: '2/5', reduccion: 40, jornada: 60 },
  { fraccion: '1/2', reduccion: 50, jornada: 50 },
  { fraccion: '2/3', reduccion: 66.66, jornada: 33.33 }
];
let motivos_permisos = [];
let fechasGuardadas = [ {  }];
let fechasGuardadas_permiso = [ {  }];
let tiposDias = [];
	
	
	
if(localStorage.getItem("fechasGuardadas")===null){
	let fechasGuardadas = [ {  }];
	let motivos_permisos = [];
	}else{
	fechasGuardadas = JSON.parse(localStorage.getItem("fechasGuardadas"));
	motivos_permisos = JSON.parse(localStorage.getItem("motivos_permisos"));
	}
if(localStorage.getItem("fechasGuardadas_permiso")===null){
	let fechasGuardadas_permiso = [ {  }];
	}else{
	fechasGuardadas_permiso = JSON.parse(localStorage.getItem("fechasGuardadas_permiso"));
	}


    
	if(localStorage.getItem("dia_trabajo")===null){
	let dia_trabajo = [];
	let mes_trabajo = [];
	let año_trabajo = [];
	let tipo_trabajo = [];
	}else{
	dia_trabajo = JSON.parse(localStorage.getItem("dia_trabajo"));
    mes_trabajo = JSON.parse(localStorage.getItem("mes_trabajo"));
	año_trabajo = JSON.parse(localStorage.getItem("año_trabajo"));
    tipo_trabajo = JSON.parse(localStorage.getItem("tipo_trabajo"));
		

	}
    if(localStorage.getItem("reducciones")==null){
        let reducciones = [];
    } else {
        reducciones = JSON.parse(localStorage.getItem("reducciones"));
    }
  






let currentDate = new Date();
        function renderCalendar() {
			trabajo();
            
			calendario=1;
            let mes_siguiente = document.getElementsByClassName("calendar-header");
            mes_siguiente[0].innerHTML='<button onclick="prevMonth()">&#9665;</button><h2 id="month-year"></h2><button onclick="nextMonth()">&#9655;</button>';

            let dias_semana = document.getElementsByClassName("dias");
            dias_semana[0].innerHTML = '<div class="l"> Lunes</div> <div class="m"> Martes</div><div class="x">Miercoles</div><div class="j">Jueves</div><div class="v">Viernes</div><div class="s">Sabado</div><div class="d">Domingo</div>';
            const daysContainer = document.getElementById("calendar-days");
            if (daysContainer.classList.contains("ensenar")) {
                daysContainer.classList.remove("ensenar");
            }
            const monthYear = document.getElementById("month-year");
            daysContainer.innerHTML = "";
            festivo_semana_santa=semana_santa();
           
            let firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
            
            let lastDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
            monthYear.innerText = currentDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
            for (let i = 1; i < firstDay; i++) {
                let emptyCell = document.createElement("div");
                daysContainer.appendChild(emptyCell);
            }
            for (let i = 1; i <= lastDate; i++) {
                let dayCell = document.createElement("div");
                dayCell.classList.add("day");
                dayCell.innerText = i;
				dayCell.onclick = function() { openEventModal1(dayCell, i,currentDate.getMonth()); };
                daysContainer.appendChild(dayCell);

                if (esDiaReduccion(i, currentDate.getMonth(), currentDate.getFullYear())) {
                    const reducCircle = document.createElement('div');
                    reducCircle.className = 'circulo_reduccion';
                    reducCircle.title = 'Reducción de jornada';
                    dayCell.appendChild(reducCircle);
                }

                //Para los sabados  y los domingos en rojo
                let dayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), i).getDay();
                if (dayOfWeek === 0) {  // Domingo
                    dayCell.style.backgroundColor = "#FFCCCC";  
                } else if (dayOfWeek === 6) {  // Sábado
                    dayCell.style.backgroundColor = "#FFCCCC";  
                }
                
                //Para los festivos
                let dayOfMonth = currentDate.getMonth();
                for(let j=0; j<14;j++){
                    if(i==festivo_dias[j] && dayOfMonth==festivo_mes[j]){
                        dayCell.classList.add("festivo");
                    }
                }
                //Para la semana santa
                if(i==festivo_semana_santa[0]-3 && dayOfMonth==festivo_semana_santa[1]){
                    dayCell.classList.add("festivo_semana_santa");
                }
                if(i==festivo_semana_santa[0]-2 && dayOfMonth==festivo_semana_santa[1]){
                    dayCell.classList.add("festivo_semana_santa");
                }
                if(i==festivo_semana_santa[0]+1 && dayOfMonth==festivo_semana_santa[1]){
                    dayCell.classList.add("festivo_semana_santa");
                }
                let tipo = document.getElementById("event-type").value;
                let colors = {
                "Laborable": "lightblue",
                "Pase": "lightgreen",
                "Guardia 24h": "red",
                "Guardia 17h": "orange",
                "Guardia 6h": "purple",
                "Guardia 13h": "pink",
				"Vacaciones": "yellow",
                "Saliente": "gold",
                "APP":"darkblue"
				
                }  ;
				if(tipo_trabajo!= null){
                for (let n = 0; n <= tipo_trabajo.length; n++){
                 if(i==dia_trabajo[n] && currentDate.getMonth()==mes_trabajo[n] && currentDate.getFullYear()==año_trabajo[n]){
                    if (tipo ) {
                
                        let circleContainer = dayCell.querySelector(".circulo-wrapper");
                        if (!circleContainer) {
                            circleContainer = document.createElement("div");
                            circleContainer.classList.add("circulo-wrapper");
                            dayCell.appendChild(circleContainer);
                        }
                        const circulo = document.createElement("button");
                        circulo.classList.add("circulo");
                        circulo.style.backgroundColor = colors[tipo_trabajo[n]];
                        circulo.title = tipo_trabajo[n];
                        circleContainer.appendChild(circulo);
            
                    }
                
                 }
                }
				
				fechasGuardadas.forEach((intervalo, index) => {
							const fechaInicio = new Date(intervalo.inicio);
							const fechaFin = new Date(intervalo.fin);

							const inicioDia = fechaInicio.getDate();
							const inicioMes = fechaInicio.getMonth(); 
							const inicioAnio = fechaInicio.getFullYear();

							const finDia = fechaFin.getDate();
							const finMes = fechaFin.getMonth();
							const finAnio = fechaFin.getFullYear();
							if (inicioAnio==currentDate.getFullYear() && inicioMes==currentDate.getMonth() && inicioDia<=i||inicioAnio==currentDate.getFullYear() && inicioMes < currentDate.getMonth() || inicioAnio<currentDate.getFullYear()){
								if (finAnio==currentDate.getFullYear() && finMes==currentDate.getMonth() && finDia>=i||finAnio==currentDate.getFullYear() && finMes > currentDate.getMonth() || finAnio>currentDate.getFullYear()){
									
									dayCell.style.backgroundColor="#E6E6FA";
									dayCell.innerText = `${dayCell.innerText}\n(Excedencia)`;
								}	
								
							}
							});
							
					fechasGuardadas_permiso.forEach((intervalo, index) => {
							const fechaInicio = new Date(intervalo.inicio);
							const fechaFin = new Date(intervalo.fin);

							const inicioDia = fechaInicio.getDate();
							const inicioMes = fechaInicio.getMonth(); 
							const inicioAnio = fechaInicio.getFullYear();

							const finDia = fechaFin.getDate();
							const finMes = fechaFin.getMonth();
							const finAnio = fechaFin.getFullYear();
							if (inicioAnio==currentDate.getFullYear() && inicioMes==currentDate.getMonth() && inicioDia<=i||inicioAnio==currentDate.getFullYear() && inicioMes < currentDate.getMonth() || inicioAnio<currentDate.getFullYear()){
								if (finAnio==currentDate.getFullYear() && finMes==currentDate.getMonth() && finDia>=i||finAnio==currentDate.getFullYear() && finMes > currentDate.getMonth() || finAnio>currentDate.getFullYear()){
									
									dayCell.style.backgroundColor="#FFD1DC";
									dayCell.innerText = `${dayCell.innerText}\n(Permiso)`;
								}	
								
							}
							});
				}
            }
        }
        
        function mensual(){
            renderCalendar();
            actualizarResumen();
        }
       
        function anual(){
			trabajo();
			calendario=0;
            festivo_semana_santa=semana_santa();
            let year = currentDate.getFullYear(); 
            let ano_siguiente = document.getElementsByClassName("calendar-header");
            ano_siguiente[0].innerHTML='<button onclick="prevAno()">&#9665;</button><h2 id="month-year"></h2><button onclick="nextAno()">&#9655;</button>';

            let dias_semana = document.getElementsByClassName("dias");
            dias_semana[0].innerHTML = ""; 
            let container = document.getElementById("calendar-days"); 
            container.innerHTML = ""; 
            
            container.classList.add("ensenar");
            

            for (let mes = 0; mes < 12; mes++) {
                let monthContainer = document.createElement("div");
                monthContainer.classList.add("month-container");
        
                let monthTitle = document.createElement("h3");
                monthTitle.innerText = new Date(year, mes).toLocaleDateString("es-ES", { month: "long", year: "numeric" });
                monthContainer.appendChild(monthTitle);

                let diasGrid = document.createElement("div");
                diasGrid.classList.add("rejilla-dias");
                
                let totalDias = new Date(year, mes + 1, 0).getDate();
                let primerDia = (new Date(year, mes, 1).getDay() + 6) % 7;
            
                        for (let i = 0; i < primerDia; i++){
                            let vacio = document.createElement("div");
                            vacio.classList.add("dia-año");
                            diasGrid.appendChild(vacio);
                        }
            
                        for (let dia = 1; dia <= totalDias; dia++){
                            let diaElementoAño = document.createElement("div");
                            diaElementoAño.textContent = dia;
                            diaElementoAño.classList.add("dia-año");
                            diaElementoAño.onclick = function() { openEventModal1(diaElementoAño, dia, mes); };
                            
                           diasGrid.appendChild(diaElementoAño);

                           if (esDiaReduccion(dia, mes, year)) {
                            
                            diaElementoAño.style.backgroundColor='#FFA500';
                            }

                           //Para los sabados  y los domingos en rojo
                            let dayOfWeek = new Date(year, mes, dia).getDay();
                            if (dayOfWeek === 6) {  // Sabado
                                diaElementoAño.style.backgroundColor = "#FFCCCC";  
                            } else if (dayOfWeek === 0) {  // Domingo
                                diaElementoAño.style.backgroundColor = "#FFCCCC";  
                            }
                            //Para los festivos
                            for(let j=0; j<14;j++){
                                if(dia==festivo_dias[j] && mes==festivo_mes[j]){
                                    diaElementoAño.style.backgroundColor = "#99AABB";
                                }
                            
                            }
                            
                            if(dia==festivo_semana_santa[0]-3 && mes==festivo_semana_santa[1]){
                                
                                diaElementoAño.style.backgroundColor = "#cb9019"
                            }
                            if(dia==festivo_semana_santa[0]-2 && mes==festivo_semana_santa[1]){
                                
                                diaElementoAño.style.backgroundColor = "#cb9019"
                            }
                            if(dia==festivo_semana_santa[0]+1 && mes==festivo_semana_santa[1]){
                                
                                diaElementoAño.style.backgroundColor = "#cb9019"
                            }
                            diasGrid.appendChild(diaElementoAño);
                            let tipo = document.getElementById("event-type").value;
                            let colors = {
                            "Laborable": "lightblue",
                            "Pase": "lightgreen",
                            "Guardia 24h": "red",
                            "Guardia 17h": "orange",
                            "Guardia 6h": "purple",
                            "Guardia 13h": "pink",
							"Vacaciones": "yellow",
                            "APP":"darkblue"
                            }  
                            for (let n = 0; n <= tipo_trabajo.length; n++){
                            if(dia==dia_trabajo[n] && mes==mes_trabajo[n] && year==año_trabajo[n]){
                                if (tipo ) {
                                    diaElementoAño.style.backgroundColor = colors[tipo_trabajo[n]];
                                    diaElementoAño.innerText = `${diaElementoAño.innerText}\n(${tipo_trabajo[n]})`;
                                    
                        
                                }
                            
                            }
                            }
							
							
							fechasGuardadas.forEach((intervalo, index) => {
							const fechaInicio = new Date(intervalo.inicio);
							const fechaFin = new Date(intervalo.fin);

							const inicioDia = fechaInicio.getDate();
							const inicioMes = fechaInicio.getMonth(); 
							const inicioAnio = fechaInicio.getFullYear();

							const finDia = fechaFin.getDate();
							const finMes = fechaFin.getMonth();
							const finAnio = fechaFin.getFullYear();
							if (inicioAnio==year && inicioMes==mes && inicioDia<=dia||inicioAnio==year && inicioMes < mes || inicioAnio<year){
								if (finAnio==year && finMes==mes && finDia>=dia||finAnio==year && finMes > mes || finAnio>year){
									
									diaElementoAño.style.backgroundColor="#E6E6FA";
									diaElementoAño.innerText = `${diaElementoAño.innerText}`;
								}	
								
							}
							});
							
							fechasGuardadas_permiso.forEach((intervalo, index) => {
							const fechaInicio = new Date(intervalo.inicio);
							const fechaFin = new Date(intervalo.fin);

							const inicioDia = fechaInicio.getDate();
							const inicioMes = fechaInicio.getMonth(); 
							const inicioAnio = fechaInicio.getFullYear();

							const finDia = fechaFin.getDate();
							const finMes = fechaFin.getMonth();
							const finAnio = fechaFin.getFullYear();
							if (inicioAnio==year && inicioMes==mes && inicioDia<=dia||inicioAnio==year && inicioMes < mes || inicioAnio<year){
								if (finAnio==year && finMes==mes && finDia>=dia||finAnio==year && finMes > mes || finAnio>year){
									
									diaElementoAño.style.backgroundColor="#FFD1DC";
									diaElementoAño.innerText = `${diaElementoAño.innerText}`;
								}	
								
							}
							});
                        }
						
                        monthContainer.appendChild(diasGrid);
                        container.appendChild(monthContainer);
               
                }
                document.getElementById("month-year").innerText = currentDate.getFullYear();
                actualizarResumen();

        }
        function prevMonth() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
            actualizarResumen();
        }
        function nextMonth() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
            actualizarResumen();
        }
        function prevAno() {
            currentDate.setFullYear(currentDate.getFullYear() - 1);
            anual();
            actualizarResumen();
        }
        function nextAno() {
            currentDate.setFullYear(currentDate.getFullYear() + 1);
            anual();
            actualizarResumen();
        }
        function semana_santa(){
            año=currentDate.getFullYear();
            a=año % 19;
            b=año % 4;
            c=año % 7;
            d=(24+(19*a)) % 30;
            e=((2*b)+(4*c)+(6*d)+5) % 7;
            if ((22+d+e) <= 31) {
                mes_santa=2;
                dia_santa=22+d+e;
            }
            else{
                mes_santa=3;
                dia_santa=d+e-9;
            }
            return [dia_santa-1,mes_santa];
        }
       
		function openReduccionModal() {
            document.getElementById('reduccion').style.display = 'block';
			
			
            const inicio = new Date();
            const fin = new Date();
            fin.setMonth(fin.getMonth() + 3);
            
            document.getElementById('reduccion_inicio').valueAsDate = inicio;
            document.getElementById('reduccion_fin').valueAsDate = fin;
          }
          
          
          
          function guardarReduccion() {
            const inicio = new Date(document.getElementById('reduccion_inicio').value);
            const fin = new Date(document.getElementById('reduccion_fin').value);
            const tipo = document.getElementById('reduccion_tipo').value;
            
            if (!inicio || !fin) {
              alert("selecciona las dos fechas");
              return;
            }
            
            if (inicio > fin) {
              alert("la fecha de inicio tiene que estar antes que la fecha final");
              return;
            }
            
        
            reducciones.push({
              inicio: inicio,
              fin: fin,
              tipo: tipo,
              diasGenerados: CalcularDiasReduccion(inicio, fin, tipo)
            });
            
			console.log(reducciones);
            
            localStorage.setItem('reducciones', JSON.stringify(reducciones));
            
            closeReduccionModal();
            actualizarResumen();
            if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
          }
          function closeReduccionModal() {
           document.getElementById('reduccion').style.display = 'none';
			
          }
          function CalcularDiasReduccion(inicio, fin, tipo) {
            
            const reduccion = reduccionOpciones.find(r => r.fraccion === tipo).reduccion;
            
            
            let dias_laborables = 0;
            const current = new Date(inicio);
            
            while (current <= fin) {
              const dia_semana_r = current.getDay();
              if (dia_semana_r !== 0 && dia_semana_r !== 6) { 
                dias_laborables++;
              }
              current.setDate(current.getDate() + 1);
            }
            
            
            return Math.round(dias_laborables * (reduccion / 100));
          }
          
          
          function esDiaReduccion(dia, mes, year) {
            const fecha = new Date(year, mes, dia);
            return reducciones.some(r => 
              fecha >= r.inicio && 
              fecha <= r.fin && 
              fecha.getDay() !== 0 && 
              fecha.getDay() !== 6
            );
          }

        
        
    function openListasModal() {
        document.getElementById('listas-modal').style.display = 'block';
    }
  
    function closeListasModal() {
     document.getElementById('listas-modal').style.display = 'none';
    }
  
    function procesarLista(accion) {
        const tipo = document.getElementById('lista-tipo').value;
        const datos = document.getElementById('lista-datos').value;
        const lineas = datos.split('\n').filter(linea => linea.trim() !== '');
        
        const nuevosDias = [];
        lineas.forEach(linea => {
        const [year, month, day] = linea.trim().split('-').map(Number);
        if (year && month && day) {
            nuevosDias.push({
            dia: day,
            mes: month - 1, 
            año: year,
            tipo: tipo
            });
        }
        });
        
        if (accion === 'reemplazar') {
        
        if (tipo === 'festivos') {
            festivo_dias = [];
            festivo_mes = [];
        } else {
            tipo_trabajo = tipo_trabajo.filter((t, i) => t !== tipo);
            
        }
        }
        
        
        nuevosDias.forEach(dia => {
        if (tipo === 'festivos') {
            festivo_dias.push(dia.dia);
            festivo_mes.push(dia.mes);
        } else {
            dia_trabajo.push(dia.dia);
            mes_trabajo.push(dia.mes);
            año_trabajo.push(dia.año);
            tipo_trabajo.push(tipo);
        }
        });
        guardarDatos();
        closeListasModal();
        renderCalendar();
    }
    function fusionarLista() {
        procesarLista('fusionar');
    }
    
    function reemplazarLista() {
        if (confirm("seguro?")) {
        procesarLista('reemplazar');
        }
    }

    function actualizarResumen() {
    const esVistaAnual = calendario === 0;
    const tabla = document.getElementById('tabla-resumen').querySelector('tbody');
    tabla.innerHTML = '';
    
    // Definir período a analizar
    const fechaInicio = esVistaAnual ? 
        new Date(currentDate.getFullYear(), 0, 1) :
        new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    
    const fechaFin = esVistaAnual ?
        new Date(currentDate.getFullYear(), 11, 31) :
        new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    
    // Configuración de tipos de días con sus reglas
    const configTipos = {
        "Vacaciones": {
            texto: "Vacaciones",
            generados: esVistaAnual ? 27 : calcularVacacionesMensuales(currentDate.getMonth()),
            decimales: 0
        },
        "APP": {
            texto: "Días APP",
            generados: esVistaAnual ? 3 : calcularAPPMensuales(currentDate.getMonth()),
            decimales: 0
        },
        "Guardia 24h": {
            texto: "Guardias 24h",
            generados: calcularGuardiasGeneradas(fechaInicio, fechaFin, 24),
            decimales: 2
        },
        "Guardia 17h": {
            texto: "Guardias 17h",
            generados: calcularGuardiasGeneradas(fechaInicio, fechaFin, 17),
            decimales: 2
        },
        "Guardia 6h": {
            texto: "Guardias 6h",
            generados: calcularGuardiasGeneradas(fechaInicio, fechaFin, 6),
            decimales: 2
        },
        "Reducción": {
            texto: "Horas reducción",
            generados: calcularReducciones(fechaInicio, fechaFin),
            decimales: 2
        },
        "Festivos": {
            texto: "Días festivos",
            generados: contarFestivosPeriodo(fechaInicio, fechaFin),
            decimales: 0
        }
    };
    
    // Inicializar conteo
    const conteo = {};
    Object.keys(configTipos).forEach(tipo => {
        conteo[tipo] = {
            asignados: 0,
            generados: configTipos[tipo].generados
        };
    });
    
    // Contar días asignados en el período
    for (let i = 0; i < tipo_trabajo.length; i++) {
        const fecha = new Date(año_trabajo[i], mes_trabajo[i], dia_trabajo[i]);
        if (fecha >= fechaInicio && fecha <= fechaFin) {
            if (conteo[tipo_trabajo[i]]) {
                conteo[tipo_trabajo[i]].asignados++;
            }
        }
    }
    
    // Contar festivos
    conteo["Festivos"].asignados = contarFestivosPeriodo(fechaInicio, fechaFin);
    
    // Generar filas de la tabla
    Object.keys(configTipos).forEach(tipo => {
        const fila = document.createElement('tr');
        const config = configTipos[tipo];
        
        // Calcular valores derivados
        const restantes = Math.max(0, conteo[tipo].generados - conteo[tipo].asignados);
        const excedentes = Math.max(0, conteo[tipo].asignados - conteo[tipo].generados);
        
        // Formatear números
        const formato = num => num.toFixed(config.decimales);
        
        // Celda Tipo
        fila.appendChild(crearCelda(config.texto));
        
        // Celda Generados
        fila.appendChild(crearCelda(formato(conteo[tipo].generados)));
        
        // Celda Asignados
        const celdaAsignados = crearCelda(formato(conteo[tipo].asignados));
        if (conteo[tipo].asignados > conteo[tipo].generados) {
            celdaAsignados.style.color = 'red';
        }
        fila.appendChild(celdaAsignados);
        
        // Celda Restantes
        const celdaRestantes = crearCelda(formato(restantes));
        if (restantes > 0) celdaRestantes.style.color = 'green';
        fila.appendChild(celdaRestantes);
        
        // Celda Excedentes
        const celdaExcedentes = crearCelda(formato(excedentes));
        if (excedentes > 0) celdaExcedentes.style.color = 'orange';
        fila.appendChild(celdaExcedentes);
        
        tabla.appendChild(fila);
    });
}

// Funciones auxiliares
function crearCelda(texto) {
    const celda = document.createElement('td');
    celda.textContent = texto;
    return celda;
}

function calcularVacacionesMensuales(mes) {
    // Lógica para calcular vacaciones mensuales
    if (mes >= 5 && mes <= 8) return 15/4; // Verano distribuido
    if (mes === 11 || mes === 0) return 5/2; // Invierno distribuido
    return 0;
}

function calcularAPPMensuales(mes) {
    // Lógica para calcular APPs mensuales
    return mes === 11 ? 1 : 0; // Ejemplo: 1 APP en diciembre
}

function calcularGuardiasGeneradas(inicio, fin, horas) {
    // Lógica para calcular guardias esperadas
    const dias = Math.floor((fin - inicio) / (1000 * 60 * 60 * 24));
    return horas === 24 ? dias / 6 : dias / 10; // Ejemplo simplificado
}

function calcularReducciones(inicio, fin) {
    let total = 0;
    reducciones.forEach(r => {
        if (r.inicio <= fin && r.fin >= inicio) {
            const inicioEfectivo = r.inicio < inicio ? inicio : r.inicio;
            const finEfectivo = r.fin > fin ? fin : r.fin;
            total += CalcularDiasReduccion(inicioEfectivo, finEfectivo, r.tipo);
        }
    });
    return total;
}

function contarFestivosPeriodo(inicio, fin) {
    let count = 0;
    for (let i = 0; i < festivo_dias.length; i++) {
        const fecha = new Date(currentDate.getFullYear(), festivo_mes[i], festivo_dias[i]);
        if (fecha >= inicio && fecha <= fin) count++;
    }
    return count;
}
    

        

        function openEventModal1(element, day, mes) {
            selectedDayElement = element;
            document.getElementById("selected-date").innerText = `Selecciona el tipo de evento para el ${day}/${mes + 1}/${currentDate.getFullYear()}`;
            document.getElementById("event-modal").style.display = "block";
            console.log(document.getElementById("event-modal").style.display);
            mes1=mes;
        }

        document.getElementById("save-event").onclick = function () {
            let tipo = document.getElementById("event-type").value;
            let colors = {
                "Laborable": "lightblue",
                "Pase": "lightgreen",
                "Guardia 24h": "red",
                "Guardia 17h": "orange",
                "Guardia 6h": "purple",
                "Guardia 13h": "pink",
				"Vacaciones": "yellow",
                "APP":"darkblue"
            };
            
            if (tipo && selectedDayElement) {
                
				let day = selectedDayElement.innerText.split("\n")[0];

                if (tipo !== "Reducción" && esDiaReduccion(day, mes1, currentDate.getFullYear())) {
                    alert("No puedes modificar un día con reducción de jornada");
                    return;
                }

                if(tipo == "APP") {
                    let cuenta_APP = 0;
                    for(let i = 0; i < tipo_trabajo.length; i++) {
                        if(tipo_trabajo[i] === "APP" && año_trabajo[i] === currentDate.getFullYear()) {
                            cuenta_APP++;
                        }
                    }
                    if(cuenta_APP >= 3) {
                        alert(" Límite de APPs alcanzado\n\nYa has asignado 3 días de APPs este año.\nNo puedes añadir más días de APP.");
                        return;
                    }
                    let es_festivo_app = false;
                    for(let j = 0; j < festivo_dias.length; j++) {
                        if(day == festivo_dias[j] && mes1 == festivo_mes[j]) {
                            es_festivo_app = true;
                            break;
                        }
                        if(!es_festivo_app) {
                            const fechas_ss_app = semana_santa();
                            if(mes1 == fechas_ss_app[1]) {
                                if(day == fechas_ss_app[0]-3 || day == fechas_ss_app[0]-2 || day == fechas_ss_app[0]+1) {
                                    es_festivo_app = true;
                                }
                            }
                        }
                        
                        if(es_festivo_app) {
                            alert("Estás seleccionando un día festivo como APP.\n\nEste día ya es no laborable.");
                            return;
                        
                        }
                        const dia_semana = new Date(currentDate.getFullYear(), mes1, day).getDay();
                        if(dia_semana == 0 || dia_semana == 6) {
                            alert("No se pueden seleccionar APP en fin de semana\n\nLos sábados y domingos no son válidos para APP.");
                            return;
                        }
                    }

                }
				if(tipo == "Vacaciones") {
                    let cuenta_vacaciones = 0;
                    let cuenta_vacaciones_2=0;
                    for(let i = 0; i < tipo_trabajo.length; i++) {
                        if(tipo_trabajo[i] === "Vacaciones" && año_trabajo[i] === currentDate.getFullYear()) {
                            cuenta_vacaciones++;
                        }
                    }
                    if(cuenta_vacaciones >= 27) {
                        alert(" Límite de vacaciones alcanzado\n\nYa has asignado 27 días de vacaciones este año.\nNo puedes añadir más días de vacaciones.");
                        return;
                    }
                   
                    let es_festivo = false;
                    for(let j = 0; j < festivo_dias.length; j++) {
                        if(day == festivo_dias[j] && mes1 == festivo_mes[j]) {
                            es_festivo = true;
                            break;
                        }
                    }
                    
                    
                    if(!es_festivo) {
                        const fechas_ss = semana_santa();
                        if(mes1 == fechas_ss[1]) {
                            if(day == fechas_ss[0]-3 || day == fechas_ss[0]-2 || day == fechas_ss[0]+1) {
                                es_festivo = true;
                            }
                        }
                    }
                    
                    if(es_festivo) {
                        alert("Estás seleccionando un día festivo como vacaciones.\n\nEste día ya es no laborable.");
                        return;
                    
                    }
                    const dia_semana = new Date(currentDate.getFullYear(), mes1, day).getDay();
                    if(dia_semana == 0 || dia_semana == 6) {
                        alert("No se pueden seleccionar vacaciones en fin de semana\n\nLos sábados y domingos no son válidos para vacaciones.");
                        return;
                    }
                    if(mes1 == 11 || mes1 == 0) {
                        const fecha_invierno = new Date(currentDate.getFullYear(), mes1, day);
                        const fiesta_diciembre_s = new Date(currentDate.getFullYear(), 11, 21); 
                        const fiesta_diciembre_f = new Date(currentDate.getFullYear(), 11, 28);   
                        const fiesta_enero_s = new Date(currentDate.getFullYear(), 0, 1);     
                        const fiesta_enero_f = new Date(currentDate.getFullYear(), 0, 7);
                        if(!(
                            (fecha_invierno >= fiesta_diciembre_s && fecha_invierno <= fiesta_diciembre_f) ||
                            (fecha_invierno >= fiesta_enero_s && fecha_invierno <= fiesta_enero_f)
                        )) {
                            alert("En invierno solo puedes seleccionar vacaciones:\n- Semana del 25 de Diciembre\n- Semana del 1 de Enero");
                            return;
                        }
                    }
                }
				
				
				let aux=0;
				if(document.getElementById("event-type").value=="Pase"||"Guardia 24h"==document.getElementById("event-type").value||"Guardia 13h"==document.getElementById("event-type").value){
				let fecha = new Date(currentDate.getFullYear(), mes1, day);

				const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
				dias[fecha.getDay()]
				if (dias[fecha.getDay()]!="domingo" && dias[fecha.getDay()]!="sábado"){
					
					
					aux=1;
					
				}
			}
			
			
				if(document.getElementById("event-type").value=="Laborable"){
				let fecha = new Date(currentDate.getFullYear(), mes1, day);

				const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
				dias[fecha.getDay()]
				if (dias[fecha.getDay()]=="domingo" || dias[fecha.getDay()]=="sábado"){
					
					
					aux=1;
					
					
				}
			}
			
			
			
			if(document.getElementById("event-type").value=="Guardia 17h"||document.getElementById("event-type").value=="Guardia 6h"){
				aux=1;
				for (let n=0;n<dia_trabajo.length;n++){
                        if (currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]=="Saliente"){
					
							aux=0;
							}
					
				}
			}
			
			if(document.getElementById("event-type").value=="Guardia 17h"||document.getElementById("event-type").value=="Guardia 6h"){
				
				for (let n=0;n<dia_trabajo.length;n++){
                        if (currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]=="Guardia 17h"||currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]=="Guardia 6h"){
					
							aux=1;
							}
					
				}
			}
			if(document.getElementById("event-type").value=="Guardia 24h"||document.getElementById("event-type").value=="Guardia 13h"){
				
				for (let n=0;n<dia_trabajo.length;n++){
                        if (currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]=="Guardia 13h"||currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]=="Guardia 24h"){
					
							aux=1;
							}
					
				}
			}
			
			
				for (let n=0;n<dia_trabajo.length;n++){
                        if (currentDate.getFullYear()==año_trabajo[n]&& mes1==mes_trabajo[n]&&day==dia_trabajo[n]&&tipo_trabajo[n]==document.getElementById("event-type").value){
					
							aux=1;
							}
					
				}
			
			
			
			
				if (aux==1){
					alert("No se puede poner la eso ahi");
				}
				if (aux==0){
				dia_trabajo.push(day);
				mes_trabajo.push(mes1);
				año_trabajo.push(currentDate.getFullYear());
				tipo_trabajo.push(document.getElementById("event-type").value);
				
			
                closeModal();
				
                let borrar = [];
                for (i=0;i<=dia_trabajo.length;i++){
                    if (tipo_trabajo[i]=="Libre"){
                        año=año_trabajo[i];
                        mes=mes_trabajo[i];
                        dia=dia_trabajo[i];
                        
                        for (let n=0;n<=dia_trabajo.length;n++){
                            if (año==año_trabajo[n]&& mes==mes_trabajo[n]&&dia==dia_trabajo[n]){
                             borrar.push(n);

                            }
                        }
                        let valor=0;
                        for (let n of borrar){

                            año_trabajo.splice(n-valor,1);
                            mes_trabajo.splice(n-valor,1);
                            dia_trabajo.splice(n-valor,1);
                            tipo_trabajo.splice(n-valor,1);
                            valor++;
                        }
                    }
                }
                guardia();
			if (calendario==0){
              anual(); 
			}
				else{
				mensual();
				}
				                          
				let datos = [];

				for (let i = 0; i < dia_trabajo.length; i++) {
				  datos.push({
					dia: dia_trabajo[i],
					mes: mes_trabajo[i],
					año: año_trabajo[i],
					tipo: tipo_trabajo[i]
				  });
				}
				
				localStorage.setItem("dia_trabajo", JSON.stringify(dia_trabajo));
				localStorage.setItem('mes_trabajo',JSON.stringify( mes_trabajo));
				localStorage.setItem("año_trabajo", JSON.stringify(año_trabajo));
				localStorage.setItem("tipo_trabajo", JSON.stringify(tipo_trabajo));
				
				trabajo();
			}
            }
            actualizarResumen();
        };
        function closeModal() {
            document.getElementById("event-modal").style.display = "none";
        }
		
		function trabajo(){
			let auxiliar=0;
            let auxiliar_2=0;
            let auxiliar_3=0;
			for(let i=5; i<10;i++){
				for (let n=1;n<32;n++){
					for (let s=0;s<=dia_trabajo.length;s++){
						if(i==6 && n>14||7<=i<=8||i==9 && n<16){
						if (dia_trabajo[s]==n && mes_trabajo[s]==i && año_trabajo[s]==currentDate.getFullYear() && tipo_trabajo[s]=="Vacaciones"){
							auxiliar++;
						}
						}
					}
				}
			}
            for (let i = 0; i < tipo_trabajo.length; i++) {
                if (tipo_trabajo[i] === "Vacaciones" && año_trabajo[i] === currentDate.getFullYear()) {
                    if ((mes_trabajo[i] === 10 &&  dia_trabajo[i] >= 29) || (mes_trabajo[i] === 11) ||  (mes_trabajo[i] === 0 &&  dia_trabajo[i] <= 7)) {    
                        auxiliar_2++;
                    }
                }
            }
            for (let i = 0; i < tipo_trabajo.length; i++) {
                if (tipo_trabajo[i] === "APP" && año_trabajo[i] === currentDate.getFullYear()) {
                    if ((mes_trabajo[i] === 10 &&  dia_trabajo[i] >= 29) || (mes_trabajo[i] === 11) ||  (mes_trabajo[i] === 0 &&  dia_trabajo[i] <= 7)) {    
                        auxiliar_3++;
                    }
                }
            }
			if (auxiliar<15){
				document.getElementById("cuadro").innerText = "TIENES QUE COGER LAS VACACIONES DE VERANO";
			}
			else{
				document.getElementById("cuadro").innerText = "CORRECTO";
				
			}
            if (auxiliar_2<5){
				document.getElementById("cuadro").innerText += "\nTIENES QUE COGER LAS VACACIONES DE INVIERNO";

			}
			else{
				document.getElementById("cuadro").innerText += "/nCORRECTO";
				
			}
            if (auxiliar_3<1){
				document.getElementById("cuadro").innerText += "\nTIENES QUE COGER UN APP";
			}
			else{
				document.getElementById("cuadro").innerText += "/nCORRECTO";
				
			}
			console.log(auxiliar);
		}




        function guardia() {
           
            let initialLength = tipo_trabajo.length;
            for (let s = 0; s < initialLength; s++) {
                if (tipo_trabajo[s] === "Guardia 24h" || tipo_trabajo[s] === "Guardia 17h") {
                    if (tipo_trabajo[s + 1] == null) {
						
						
						let fecha = new Date(año_trabajo[s],mes_trabajo[s], dia_trabajo[s]);

						const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
						dias[fecha.getDay()]
						if (dias[fecha.getDay()]=="sábado"){
                        dia_trabajo.push(String(parseInt(dia_trabajo[s]) + 2));
                        mes_trabajo.push(mes_trabajo[s]);
                        año_trabajo.push(año_trabajo[s]);
                        tipo_trabajo.push("Saliente");
						}
						else{
							dia_trabajo.push(String(parseInt(dia_trabajo[s]) + 1));
                        mes_trabajo.push(mes_trabajo[s]);
                        año_trabajo.push(año_trabajo[s]);
                        tipo_trabajo.push("Saliente");
						}
                    }
                }
            }
        
            
            for (let s = tipo_trabajo.length - 1; s >= 0; s--) {
                if (tipo_trabajo[s] === "Saliente" && tipo_trabajo[s - 1] !== "Guardia 24h" && tipo_trabajo[s - 1] !== "Guardia 17h") {
                    año_trabajo.splice(s, 1);
                    mes_trabajo.splice(s, 1);
                    dia_trabajo.splice(s, 1);
                    tipo_trabajo.splice(s, 1);
                }
            }
        }
		
		
		
		document.getElementById("Excedencia").onclick = function() {
			modal1.style.display = 'block';
			overlay.style.display = 'block';
		}
        
		
		document.getElementById("cerrarModal").onclick = function() {
      modal1.style.display = 'none';
      overlay.style.display = 'none';
    };

   

    document.getElementById("guardar").onclick = function () {
    const fechaInicioStr = document.getElementById('inicio').value;
    const fechaFinStr = document.getElementById('fin').value;

    if (!fechaInicioStr || !fechaFinStr) {
        alert("Por favor, selecciona ambas fechas.");
        return;
    }

    const fechaInicio = new Date(fechaInicioStr);
    const fechaFin = new Date(fechaFinStr);

    if (fechaInicio > fechaFin) {
        alert("El inicio tiene que ser antes o el final más tarde.");
        return;
    }

  

	
    for (let i = 0; i < fechasGuardadas.length; i++) {
        const ultimoFin = fechasGuardadas[i].fin;
        const fechaMinimaInicio = new Date(ultimoFin);
        fechaMinimaInicio.setMonth(fechaMinimaInicio.getMonth() + 6);

        if (fechaInicio < fechaMinimaInicio) {
            alert(`Debe haber al menos 6 meses entre el fin del último intervalo (${ultimoFin.toLocaleDateString()}) y el nuevo inicio.`);
            return;
        }
    }
	fechasGuardadas.push({ inicio: fechaInicio, fin: fechaFin });
	console.log(fechasGuardadas);
    alert(`Guardado:\nInicio: ${fechaInicioStr}\nFin: ${fechaFinStr}`);
    modal1.style.display = 'none';
    overlay.style.display = 'none';
	
	localStorage.setItem("fechasGuardadas", JSON.stringify(fechasGuardadas));
	
	if (calendario==0){
        anual(); 
		}
	else{
		mensual();
		}
};


		document.getElementById("Permiso").onclick = function() {
			modal2.style.display = 'block';
			overlay2.style.display = 'block';
		}
        
		
		document.getElementById("cerrarModal2").onclick = function() {
      modal2.style.display = 'none';
      overlay2.style.display = 'none';
    };
	
	 document.getElementById("guardar2").onclick = function () {
		 const fechaInicioStr = document.getElementById('inicio2').value;
		 const unidad = document.getElementById("unidad").value;
		 const cantidad = parseInt(document.getElementById("cantidad").value);
		 motivos_permisos.push(document.getElementById("nombre").value.trim());
		 
		 console.log(motivos_permisos);
		 
		  if (!fechaInicioStr || isNaN(cantidad)) {
			alert("Por favor, selecciona ambas fechas.");
			return;
		}

		if (cantidad < 1) {
			alert("La cantidad tiene que ser mayor  de 1.");
			return;
		}
		const fechaInicio = new Date(fechaInicioStr);
		const fecha = new Date(fechaInicioStr);
		
		if (unidad == "dias") {
        fecha.setDate(fecha.getDate() + cantidad -1);
      } else if (unidad == "semanas") {
        fecha.setDate(fecha.getDate() + (cantidad * 7) -1);
      }
	  
	  const fechaFin=fecha;

		if (fechaInicio > fechaFin) {
			alert("El inicio tiene que ser antes o el final más tarde.");
			return;
		}
		const fechaFinStr = fecha.toISOString().split("T")[0];
		
		fechasGuardadas_permiso.push({ inicio: fechaInicio, fin: fechaFin });
		console.log(fechasGuardadas_permiso);
		alert(`Guardado:\nInicio: ${fechaInicioStr}\nFin: ${fechaFinStr}`);
		modal2.style.display = 'none';
		overlay2.style.display = 'none';
		
		localStorage.setItem("motivos_permisos", JSON.stringify(motivos_permisos));
		localStorage.setItem("fechasGuardadas_permiso", JSON.stringify(fechasGuardadas_permiso));
		
		if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
		
	 }
	 
	 
	 
	document.getElementById("Eliminar_Excedencias").onclick = function () {
		
		fechasGuardadas = [];
		localStorage.setItem("fechasGuardadas", JSON.stringify(fechasGuardadas));
        actualizarResumen();
		if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
		
	}

	document.getElementById("Eliminar_Permisos").onclick = function () {
		
		motivos_permisos = [];
		fechasGuardadas_permiso = [];
		localStorage.setItem("motivos_permisos", JSON.stringify(motivos_permisos));
		localStorage.setItem("fechasGuardadas_permiso", JSON.stringify(fechasGuardadas_permiso));
        actualizarResumen();
		if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
		
	}
	
	
	document.getElementById("Mover").onclick = function() {
			modal3.style.display = 'block';
			overlay3.style.display = 'block';
		}
	document.getElementById("cerrarModal3").onclick = function() {
      modal3.style.display = 'none';
      overlay3.style.display = 'none';
    };

	document.getElementById("guardar3").onclick = function() {
	const fechaInicioStr = document.getElementById('inicio3').value;
    const fechaFinStr = document.getElementById('fin3').value;
	const movimiento = document.getElementById('movimiento3').value;
	const unidad = document.getElementById('unidad3').value
	const cantidad = document.getElementById('cantidad3').value

const fechaInicio = new Date(fechaInicioStr);
const fechaFin = new Date(fechaFinStr);


let diasMovimiento = cantidad;

if (unidad === "semanas") {
	
    diasMovimiento *= 7;
	
}
diasMovimiento=diasMovimiento;

if (movimiento=="adelantar"){
	diasMovimiento=-diasMovimiento;	
}


for (let i = 0; i < dia_trabajo.length; i++) {
    let fechaTrabajo = new Date(año_trabajo[i], mes_trabajo[i] , dia_trabajo[i]); 

    
    if (fechaTrabajo >= fechaInicio && fechaTrabajo <= fechaFin) {
       
        fechaTrabajo.setDate(fechaTrabajo.getDate() - diasMovimiento);

        
        dia_trabajo[i] = fechaTrabajo.getDate();
        mes_trabajo[i] = fechaTrabajo.getMonth() ; 
        año_trabajo[i] = fechaTrabajo.getFullYear();

    }
}
	localStorage.setItem("dia_trabajo", JSON.stringify(dia_trabajo));
				localStorage.setItem('mes_trabajo',JSON.stringify( mes_trabajo));
				localStorage.setItem("año_trabajo", JSON.stringify(año_trabajo));

		
      modal3.style.display = 'none';
      overlay3.style.display = 'none';
      actualizarResumen();
	  
	  if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
    };
function eliminar_reduccion() {
	reducciones=[];
	localStorage.setItem('reducciones', JSON.stringify(reducciones));
	if (calendario==0){
              anual(); 
			}
		else{
			mensual();
			}
}
function guardarDatos() {
    if (typeof currentDate === 'undefined') {
        console.error("currentDate no está definido.");
        return;
    }

    const datos = {
        festivos: {
            dias: festivo_dias,
            meses: festivo_mes
        },
        trabajo: {
            dias: dia_trabajo,
            meses: mes_trabajo,
            años: año_trabajo,
            tipos: tipo_trabajo
        },
		demas: {
        reducciones: reducciones,
        permisos: fechasGuardadas_permiso,
        motivos: motivos_permisos,
        excedencias: fechasGuardadas,
		},
        version: "1.0",
        fechaGuardado: new Date().toISOString()
		
    };

    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calendario_${currentDate.getFullYear()}.json`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => URL.revokeObjectURL(url), 100);
}

    function openBorrarModal() {
        document.getElementById('borrar-modal').style.display = 'block';
    }
    
    function closeBorrarModal() {
        document.getElementById('borrar-modal').style.display = 'none';
    }
    
    function confirmarBorrado() {
        if (confirm("seguro?")) {
            ejecutarBorrado();
        }
    }
    
    function guardarYBorrar() {
        guardarDatos();
        ejecutarBorrado();
    }
    
    function ejecutarBorrado() {
        const año = parseInt(document.getElementById('borrar-ano').value);
        const checkboxes = document.querySelectorAll('input[name="borrar-tipo"]:checked');
        const tiposABorrar = Array.from(checkboxes).map(cb => cb.value);
        
        tiposABorrar.forEach(tipo => {
            switch(tipo) {
                case 'festivos':
                    festivo_dias = festivo_dias.filter((_, i) => 
                        new Date(currentDate.getFullYear(), festivo_mes[i], festivo_dias[i]).getFullYear() !== año
                    );
                    festivo_mes = festivo_mes.filter((_, i) => 
                        new Date(currentDate.getFullYear(), festivo_mes[i], festivo_dias[i]).getFullYear() !== año
                    );
                    break;
                    
                case 'guardias':
                   
                    break;
                    
                
            }
        });
        
       
        localStorage.setItem('festivo_dias', JSON.stringify(festivo_dias));
        localStorage.setItem('festivo_mes', JSON.stringify(festivo_mes));
       
        
        renderCalendar();
        closeBorrarModal();
    }
document.getElementById('cargar-archivo').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const contenido = e.target.result;
        try {
            const datos = JSON.parse(contenido);

            // Validar formato básico
            if (!datos || !datos.festivos || !datos.trabajo) {
                throw new Error("Archivo inválido o incompleto.");
            }

            // Preguntar si se quiere guardar el estado actual
            if (confirm("¿Deseas guardar el calendario actual antes de cargar el nuevo?")) {
                guardarDatos();
            }

            // Restaurar datos
            festivo_dias = datos.festivos.dias;
            festivo_mes = datos.festivos.meses;
            dia_trabajo = datos.trabajo.dias;
            mes_trabajo = datos.trabajo.meses;
            año_trabajo = datos.trabajo.años;
            tipo_trabajo = datos.trabajo.tipos;
            reducciones = datos.demas.reducciones;
            fechasGuardadas_permiso = datos.demas.permisos;
            motivos_permisos = datos.demas.motivos ;
            fechasGuardadas = datos.demas.excedencias ;

            // Guardar en localStorage (opcional, si usas persistencia)
            localStorage.setItem('festivo_dias', JSON.stringify(festivo_dias));
            localStorage.setItem('festivo_mes', JSON.stringify(festivo_mes));
            localStorage.setItem('dia_trabajo', JSON.stringify(dia_trabajo));
            localStorage.setItem('mes_trabajo', JSON.stringify(mes_trabajo));
            localStorage.setItem('año_trabajo', JSON.stringify(año_trabajo));
            localStorage.setItem('tipo_trabajo', JSON.stringify(tipo_trabajo));
            localStorage.setItem('reducciones', JSON.stringify(reducciones));
            localStorage.setItem('fechasGuardadas_permiso', JSON.stringify(fechasGuardadas_permiso));
            localStorage.setItem('motivos_permisos', JSON.stringify(motivos_permisos));
            localStorage.setItem('fechasGuardadas', JSON.stringify(fechasGuardadas));

            renderCalendar();
        } catch (error) {
            alert("Error al cargar el archivo: " + error.message);
        }
    };
    reader.readAsText(file);
});

  

 
        
        
        
		trabajo();
		console.log(dia_trabajo);
		console.log(mes_trabajo);
		console.log(año_trabajo);
		console.log(tipo_trabajo);
        renderCalendar();
        
        