const leyes = [
    { 
        // 1. LOE
        frente: "Ley Orgánica 2/2006, de 3 de mayo, de Educación.", 
        dorso: "Ley Orgánica 2/2006 de Educación (LOE)", 
        color: "mostaza" 
    },
    { 
        // 2. LOMLOE
        frente: "Ley Orgánica 3/2020, de 29 de diciembre, por la que se modifica la Ley Orgánica 2/2006, de 3 de mayo, de Educación.", 
        dorso: "Ley Orgánica 3/2020 de modificación de la LOE (LOMLOE)", 
        color: "azul-marino" 
    },
    { 
        // 3. Enseñanzas mínimas
        frente: "Real Decreto 157/2022, de 1 de marzo, por el que se establecen la ordenación y las enseñanzas mínimas de la Educación Primaria.", 
        dorso: "Real Decreto 157/2022 de enseñanzas mínimas", 
        color: "verde" 
    },
    { 
        // 4. Currículo Rioja
        frente: "Decreto 41/2022, de 13 de julio, por el que se establece el currículo de la Educación Primaria y se regulan determinados aspectos sobre su organización, evaluación y promoción en la Comunidad Autónoma de La Rioja.", 
        dorso: "Decreto 41/2022 de currículo de La Rioja", 
        color: "granate" 
    },
    { 
        // 5. ROC
        frente: "Decreto 49/2008, de 31 de julio, por el que se aprueba el Reglamento Orgánico de las escuelas infantiles, de los colegios de educación primaria y de los colegios de educación infantil y primaria de la Comunidad Autónoma de La Rioja.", 
        dorso: "Decreto 49/2008 por el que se aprueba el Reglamento Orgánico de Centro (ROC) de La Rioja", 
        color: "naranja" 
    },
    { 
        // 6. Inclusión
        frente: "Decreto 43/2025, de 29 de octubre, por el que se regula la inclusión educativa en la Comunidad Autónoma de La Rioja.", 
        dorso: "Decreto 43/2025 de inclusión educativa de La Rioja", 
        color: "turquesa" 
    },
    { 
        // 7. Instrucciones 25/26
        frente: "Resolución 29/2025, de 29 de mayo, de la Dirección General de Innovación y Ordenación Educativa, por la que se dictan instrucciones sobre la organización y funcionamiento de los centros docentes públicos que imparten Educación Primaria durante el curso 2025/2026.", 
        dorso: "Resolución 29/2025 de organización y funcionamiento para el curso 2025/2026 de La Rioja", 
        color: "morado" 
    },
    { 
        // 8. PAL
        frente: "Resolución 30/2025, de 30 de mayo, de la Dirección General de Innovación y Ordenación Educativa, por la que se regula el Programa de Apoyo a la Lectoescritura en centros docentes sostenidos con fondos públicos de la Comunidad Autónoma de La Rioja.", 
        dorso: "Resolución 30/2025 del Programa de Apoyo a la Lectoescritura (PAL) de La Rioja", 
        color: "rojo" 
    },
    { 
        // 9. Convivencia
        frente: "Decreto 31/2022, de 1 de junio, por el que se regula la convivencia en los centros educativos sostenidos con fondos públicos en la Comunidad Autónoma de La Rioja.", 
        dorso: "Decreto 31/2022 de convivencia escolar de La Rioja", 
        color: "rosa" 
    },
    { 
        // 10. Eval. Psicopedagógica
        frente: "Orden EDU/53/2018, de 31 de julio, por la que se regula la evaluación psicopedagógica en los centros sostenidos con fondos públicos de la Comunidad Autónoma de La Rioja.", 
        dorso: "Orden 53/2018 de evaluación psicopedagógica de La Rioja", 
        color: "granate-claro" 
    },
    { 
        // 11. Absentismo
        frente: "Orden 11/2011, de 4 de abril, por la que se establece el protocolo de actuación ante el absentismo escolar en la Comunidad Autónoma de La Rioja.", 
        dorso: "Orden 11/2011 de protocolo de absentismo escolar de La Rioja", 
        color: "granate-claro" 
    },
    { 
        // 12. Plan Digital
        frente: "Resolución 3/2022, de 21 de febrero, de la Consejería de Educación, Cultura, Deporte y Juventud, por la que se dictan instrucciones para la implantación del Plan Digital de Centro en los centros docentes sostenidos con fondos públicos de la Comunidad Autónoma de La Rioja.", 
        dorso: "Resolución 3/2022 del Plan Digital de Centro de La Rioja", 
        color: "granate-claro" 
    },
    { 
        // 13. Competencia Digital Docente
        frente: "Resolución de 4 de mayo de 2022, de la Dirección General de Evaluación y Cooperación Territorial, por la que se publica el Acuerdo de la Conferencia Sectorial de Educación, sobre la actualización del marco de referencia de la competencia digital docente.", 
        dorso: "Resolución de 4 de mayo de 2022 sobre la competencia digital docente", 
        color: "granate-claro" 
    },
    { 
        // 14. CRAs
        frente: "Orden EDE/67/2025, de 15 de octubre, por la que se regula la organización y el funcionamiento de los Centros Rurales Agrupados en la Comunidad Autónoma de La Rioja.", 
        dorso: "Orden 67/2025 de organización de los Centros Rurales Agrupados de La Rioja", 
        color: "amarillo" 
    },
    { 
        // 15. Paisaje
        frente: "Ley 4/2025, de 1 de julio, del paisaje de La Rioja.", 
        dorso: "Ley 4/2025 del Paisaje de La Rioja", 
        color: "granate-claro" 
    },
    { 
        // 16. Patrimonio
        frente: "Ley 7/2004, de 18 de octubre, de Patrimonio Cultural, Histórico y Artístico de La Rioja.", 
        dorso: "Ley 7/2004 de Patrimonio Cultural de La Rioja", 
        color: "granate-claro" 
    },
    { 
        // 17. LODE
        frente: "Ley Orgánica 8/1985, de 3 de julio, reguladora del Derecho a la Educación.", 
        dorso: "Ley Orgánica 8/1985 reguladora del Derecho a la Educación (LODE)", 
        color: "marron" 
    },
    { 
        // 18. Biodiversidad
        frente: "Ley 42/2007, de 13 de diciembre, del Patrimonio Natural y de la Biodiversidad.", 
        dorso: "Ley 42/2007 del Patrimonio Natural y de la Biodiversidad", 
        color: "marron" 
    },
    { 
        // 19. Unidades medida
        frente: "Real Decreto 493/2020, de 28 de abril, por el que se modifica el Real Decreto 2032/2009, de 23 de diciembre, por el que se establecen las unidades legales de medida.", 
        dorso: "Real Decreto 493/2020 de unidades legales de medida", 
        color: "marron" 
    }
];

function crearTarjetas() {
    const grid = document.getElementById('grid-tarjetas');
    if (!grid) { 
        console.error("No se encontró el grid"); 
        return; 
    }
    
    // Limpiamos por si acaso
    grid.innerHTML = '';

    leyes.forEach(ley => {
        // 1. Contenedor principal de la tarjeta
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta';

        // 2. Contenedor interno que gira
        const tarjetaInner = document.createElement('div');
        tarjetaInner.className = 'tarjeta-inner';

        // 3. Cara FRONTAL 
        // Añadimos clase de borde Y clase de texto
        const frente = document.createElement('div');
        frente.className = `tarjeta-frente borde-${ley.color} texto-${ley.color}`;
        frente.innerText = ley.frente;

        // 4. Cara TRASERA
        const dorso = document.createElement('div');
        dorso.className = `tarjeta-dorso bg-${ley.color}`;
        dorso.innerText = ley.dorso;

        // Montaje
        tarjetaInner.appendChild(frente);
        tarjetaInner.appendChild(dorso);
        tarjeta.appendChild(tarjetaInner);

        // Evento de Click
        tarjeta.onclick = () => {
            tarjeta.classList.toggle('girada');
        };

        grid.appendChild(tarjeta);
    });
}

// Inicializar
document.addEventListener('DOMContentLoaded', crearTarjetas);

