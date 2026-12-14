import React from 'react';
import { Bot, Calendar, BrainCircuit, CheckCircle2, Newspaper, Presentation, Users } from 'lucide-react';

const InteligenciaArtificial = () => {
  return (
    <div className="w-full flex-col gap-6">
      <h2 className="text-2xl font-bold mb-4 font-serif">Inteligencia Artificial</h2>
      <p className="text-muted mb-6">Comunidad GenAI, IA Sessions y herramientas desarrolladas con IA.</p>
      
      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Eventos y Herramientas Presentadas</h3>
          <div className="pill-tag" style={{ background: 'rgba(0, 114, 188, 0.15)', color: 'var(--brand-blue)', borderColor: 'rgba(0, 114, 188, 0.3)' }}>
            <span>Hitos Recientes</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(0, 114, 188, 0.1)', border: '1px solid rgba(91, 196, 255, 0.28)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>Workshop AI Boost</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Arquitectura agéntica QA: escenarios y casos de prueba</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Realizado el 29 de septiembre de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Realización del workshop AI Boost para potenciar el conocimiento y el desarrollo de las capacidades de los colaboradores QA en el uso de inteligencia artificial.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Exploración de arquitectura agéntica aplicada a escenarios y casos de prueba de QA.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Espacio práctico para ampliar conocimientos y capacidades en el uso de IA.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1 1 280px', minWidth: '240px', maxWidth: '390px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/ia-2026-09-29-workshop-ai-boost.png"
                  alt="Afiche del workshop AI Boost sobre arquitectura agéntica QA, escenarios y casos de prueba"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia del workshop AI Boost realizado el 29 de septiembre de 2026</figcaption>
            </figure>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(0, 114, 188, 0.1)', border: '1px solid rgba(91, 196, 255, 0.28)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Users size={20} />
                <span>Comunidad de QA e IA</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">NextGen QA Network: primera sesión</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Sesión inaugural de NextGen QA Network para conversar, compartir y mostrar experiencias y herramientas de QA desarrolladas con inteligencia artificial o agentes de IA.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Experiencias de QA funcional y automatizado aplicadas con IA.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Herramientas y agentes de IA mostrados como apoyo a la calidad.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.2 1 320px', minWidth: '260px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/nextgen-qa-network-2026-09-09.png"
                  alt="Diapositiva de NextGen QA Network sobre QA e inteligencia artificial"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia de la sesión inaugural de NextGen QA Network</figcaption>
            </figure>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(84, 217, 154, 0.07)', border: '1px solid rgba(84, 217, 154, 0.3)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm font-semibold" style={{ color: '#8ee6b0' }}>
                <BrainCircuit size={20} />
                <span>Arquitectura multiagéntica</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Caso de éxito: primer bloque de migraciones a GitHub</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Finalización del primer bloque de migraciones desde Azure DevOps a GitHub, con reparación de repositorios que fallaban, migración de repositorios .NET y migración de bases de datos a Oracle 19c.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Reparación, sanitización y migración ejecutadas con agentes de IA especializados.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Agentes creados bajo una misma arquitectura multiagéntica reutilizable.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.3 1 320px', minWidth: '260px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/metlife-2026-09-08-migraciones-multiagenticas.png"
                  alt="Infografía de una arquitectura multiagéntica para reparar, sanitizar y migrar repositorios a GitHub"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Arquitectura utilizada por los agentes especializados en el bloque de migraciones a GitHub</figcaption>
            </figure>
          </div>
        </div>

        {/* IA Session about AI agents */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col gap-6">
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>IA Sessions</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">IA Sessions: agentes de IA en acción</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación en una IA Session dedicada al mundo de los agentes de inteligencia artificial: qué son, cómo se crean y cómo pueden interactuar con tools y skills para ejecutar tareas y resolver problemas.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Conversación sobre la creación y el uso de agentes de IA en contextos técnicos.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Revisión de la interacción de un agente con tools y skills para resolver tareas.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ width: '100%', maxWidth: '420px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/ia-2026-08-25-sesion-agentes.jpg"
                  alt="Afiche de IA Sessions sobre agentes de IA, con los participantes Jimmy Cuevas, Felipe Segovia y Javier Escobar"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Afiche de la IA Session sobre agentes de IA y su interacción con tools y skills</figcaption>
            </figure>
          </div>
        </div>

        {/* Weekly AI 2 Tech AI referents participation */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Users size={20} />
                <span>Referentes de Inteligencia Artificial GDNE</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">AI 2 Tech: participación semanal en iniciativas de IA</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Reunión de planificación semanal</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación activa en AI 2 Tech de referentes de inteligencia artificial de GDNE, espacio semanal para coordinar iniciativas, compartir avances y transformar ideas en actividades de difusión y adopción de IA.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Planificación de eventos y acciones de difusión sobre inteligencia artificial.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Planificación y ejecución de publicaciones de noticias de IA para la comunidad.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Colaboración continua en iniciativas de IA con los referentes de GDNE.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ flex: '1.15 1 300px', minWidth: '260px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/i2tech_gdne_weekly.png"
                  alt="Reunión semanal AI 2 Tech de referentes de inteligencia artificial de GDNE"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia de la reunión semanal AI 2 Tech de referentes de IA</p>
            </div>
          </div>
        </div>

        {/* AI First Mindset technical-agent architecture presentation */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>AI First Mindset</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Agentización de tareas técnicas con IA</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Presentado el 6 de agosto de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Presentación de la arquitectura de inteligencia artificial utilizada para crear agentes especializados en tareas técnicas. El enfoque integra LLM, RAG, skills, herramientas y Copilot para convertir solicitudes de migración, saneamiento y reparación en flujos repetibles y gobernados.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Arquitectura modular para diseñar agentes especializados por tipo de tarea.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Conexión de conocimiento, herramientas y modelos para automatización técnica trazable.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ flex: '1.15 1 300px', minWidth: '260px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/ai_first_mindset_august_6.png"
                  alt="Presentación AI First Mindset sobre la arquitectura de agentes para tareas técnicas con inteligencia artificial"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia de la presentación de arquitectura de agentes en AI First Mindset</p>
            </div>
          </div>
        </div>

        {/* Scheduled AI news radar card */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col gap-6">
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Newspaper size={20} />
                <span>Referentes IA GDNE</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Radar IA: noticias destacadas automatizadas</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Tarea realizada el 21 de julio de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Creación de un agente programado para que, cada mañana a las 09:00, consulte los repositorios oficiales de OpenAI, Google/Gemini y Anthropic. El agente recopila las novedades más destacadas para nutrir con información verificada al grupo de Inteligencia Artificial de GDNE.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Monitoreo diario de fuentes oficiales para identificar lanzamientos y actualizaciones relevantes.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Resumen listo para compartir con el equipo de referentes IA de GDNE.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ width: '100%', maxWidth: '920px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/radar_ia_july_21.png"
                  alt="Evidencia del agente programado Radar IA con noticias de OpenAI, Anthropic y Google Gemini"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia del informe generado por el agente programado Radar IA</p>
            </div>
          </div>
        </div>

        {/* GitHub Copilot autonomous QA agent card */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Bot size={20} />
                <span>GitHub Copilot en acción</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Agente autónomo para automatización web</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Implementación de ingeniería de inteligencia artificial para automatizar pruebas web de forma autónoma mediante un agente especializado en GitHub Copilot. El agente explora la aplicación real, analiza y extrae sus elementos, diseña los casos de prueba y los automatiza para ejecutar una revisión completa del módulo.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Navegación real de la UI con Playwright MCP para generar pruebas con evidencia.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Práctica implementada con agentes, instrucciones, skills y MCP, incluyendo ejecución y reparación del test.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ flex: '1 1 250px', minWidth: '220px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/metlife_copilot_agent.png"
                  alt="Flujo de trabajo del agente de GitHub Copilot para automatización web"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Flujo de trabajo autónomo con GitHub Copilot, Playwright MCP y evidencias</p>
            </div>
          </div>
        </div>

        {/* CAOO Presentation Card */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            
            {/* Text details */}
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <BrainCircuit size={20} />
                <span>AI First Mindset</span>
              </div>
              
              <h4 className="font-serif font-bold text-2xl text-white mb-2">CAOO: Continuous Automated QA Orchestrator</h4>
              
              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Presentado el Jueves 2 de Julio de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                CAOO es una herramienta de orquestación de QA con Inteligencia Artificial que convierte automáticamente 
                las incidencias resueltas en Jira en pruebas Playwright ejecutables, trazables y reutilizables.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Validación automatizada de bugs resueltos por el equipo de desarrollo.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Elimina el trabajo manual de regresión y verificación de incidencias Jira.</span>
                </div>
              </div>
            </div>

            {/* Meeting Screenshot (Small image in the corner/side) */}
            <div className="flex-col items-center" style={{ flex: '1 1 250px', minWidth: '220px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img 
                  src="/caoo_presentation.png" 
                  alt="CAOO Presentation AI First Mindset" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Captura de la sesión virtual AI First Mindset</p>
            </div>

          </div>
        </div>

        {/* Comunidad IA Generativa Chile Card */}
        <div className="p-6 rounded-3xl mt-4" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            
            {/* Text details */}
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <BrainCircuit size={20} />
                <span>Comunidad GenAI Chile</span>
              </div>
              
              <h4 className="font-serif font-bold text-2xl text-white mb-2">Comunidad de IA Generativa Chile: Reunión de Coordinación</h4>
              
              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Jueves 2 de Julio de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación en la primera reunión de coordinación presencial y remota de la comunidad de IA Generativa en Chile, liderada por Daniel Povedano. Inclusión oficial como Referente de Inteligencia Artificial en Chile para liderar y coordinar futuras tareas, casos de uso e iniciativas tecnológicas de IA.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Inclusión formal como Referente de IA para liderar y coordinar futuras tareas de IA en el país.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Reunión de alineamiento estratégico de comunidad con líderes técnicos y referentes de la GDN-e.</span>
                </div>
              </div>
            </div>

            {/* Session Screenshot */}
            <div className="flex-col items-center" style={{ flex: '1 1 250px', minWidth: '220px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img 
                  src="/ia_community_july_2.jpg" 
                  alt="Reunión Comunidad IA Generativa Chile" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Captura de la reunión de coordinación liderada por Daniel Povedano</p>
            </div>

          </div>
        </div>

        {/* IA Session realizada sobre consumo eficiente de tokens */}
        <div className="p-6 rounded-3xl mt-4" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col gap-6">
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>IA Sessions · Tercera participación</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">MagIA que inspira: tokens, modelos y eficiencia</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Realizada el miércoles 9 de diciembre de 2026 · 16:00 a 17:00 · Teams</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación en la IA Session dedicada al consumo de tokens tras el uso de inteligencia artificial. Se entregaron tips y detalles técnicos para disminuir el consumo manteniendo la calidad del trabajo con IA.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Revisión de tokens de entrada, salida y caché para identificar oportunidades de eficiencia.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Recomendaciones técnicas sobre elección de modelos y uso eficiente de los recursos.</span>
                </div>
              </div>

              <div className="pill-tag" style={{ background: 'rgba(84, 217, 154, 0.1)', color: '#8ee6b0', borderColor: 'rgba(84, 217, 154, 0.3)' }}>
                <span>Realizada</span>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ width: '100%', maxWidth: '760px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/ia-sessions-2026-12-09-tokens-modelos-costos.png"
                  alt="Afiche de IA Sessions MagIA que inspira, con los tres expositores y temas sobre tokens, modelos y eficiencia de costos"
                  className="w-full h-auto object-cover"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Afiche de la IA Session realizada el 9 de diciembre sobre consumo de IA y uso eficiente de recursos.</figcaption>
            </figure>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(0, 114, 188, 0.1)', border: '1px solid rgba(91, 196, 255, 0.28)' }}>
          <div className="flex-col gap-6">
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>AI Level Up · Relator</span>
              </div>
              <h4 className="font-serif font-bold text-2xl text-white mb-2">AI Level Up: avanzar del nivel 1 al nivel 2 de madurez en IA</h4>
              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Martes 1 de diciembre de 2026 · 17:00 a 18:00</span>
              </div>
              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación programada como relator en AI Level Up, un espacio para acompañar a colaboradores que se encuentran en el nivel 1 y ayudarles a avanzar hacia el nivel 2 de madurez en el uso de inteligencia artificial, compartiendo herramientas, consejos y ejemplos para incorporar la IA en sus actividades cotidianas.
              </p>
              <div className="pill-tag" style={{ background: 'rgba(91, 196, 255, 0.1)', color: 'var(--brand-blue-light)', borderColor: 'rgba(91, 196, 255, 0.28)' }}>
                <span>Programada</span>
              </div>
            </div>
            <figure className="flex-col items-center" style={{ width: '100%', maxWidth: '760px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/ia-level-up-2026-12-01-invitacion-recortada.png"
                  alt="Invitación a AI Level Up sobre el avance del nivel 1 al nivel 2 de madurez en inteligencia artificial"
                  className="w-full h-auto object-cover"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Recorte de la invitación con fecha, horario y propósito de AI Level Up.</figcaption>
            </figure>
          </div>
        </div>

        {/* IA Session Podcaster Card */}
        <div className="p-6 rounded-3xl mt-4" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col gap-6">
            
            {/* Text details */}
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Presentation size={20} />
                <span>IA Sessions</span>
              </div>
              
              <h4 className="font-serif font-bold text-2xl text-white mb-2">IA Sessions: magIA que inspira</h4>
              
              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} />
                <span>Martes 23 de Junio de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación como podcaster en la primera IA Session de la GDN-e, un nuevo formato interactivo para conversar sobre cómo la inteligencia artificial está transformando el desarrollo y las pruebas de código.
              </p>

              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Conversación sobre mejores prácticas de desarrollo y el impacto de la IA en la eficiencia de proyectos.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Espacio junto a Gustavo Vigueras (Leader Developer) y Jimmy Cuevas (Testing Leader Specialist) como Top Adopters.</span>
                </div>
              </div>
            </div>

            {/* Session Afiche/Screenshot */}
            <div className="flex-col items-center" style={{ width: '100%', maxWidth: '420px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img 
                  src="/ia_session_june_23.jpg" 
                  alt="IA Sessions magIA que inspira" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Afiche oficial de la IA Session - GDN-e</p>
            </div>

          </div>
        </div>

      </div>
      
    </div>
  );
};

export default InteligenciaArtificial;
