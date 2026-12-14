import React from 'react';
import { Bot, Calendar, CheckCircle2, Users, Lightbulb, Clock, AlertTriangle, Code2 } from 'lucide-react';

const Innovacion = () => {
  return (
    <div className="w-full flex-col gap-6">
      <h2 className="text-2xl font-bold mb-4 font-serif">Asesorías QA</h2>
      <p className="text-muted mb-6">Pruebas de concepto y pilotos de Inteligencia Artificial para el equipo QA.</p>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Formación sobre contexto en Inteligencia Artificial</h3>
          <div className="pill-tag" style={{ background: 'rgba(74, 222, 128, 0.12)', color: '#8ee6b0', borderColor: 'rgba(74, 222, 128, 0.3)' }}>
            <span>Formación realizada</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col" style={{ maxWidth: '76ch' }}>
            <div className="flex items-center gap-2 mb-2 text-sm font-semibold" style={{ color: '#8ee6b0' }}>
              <Bot size={20} />
              <span>Arquitectura de contexto · Sesión 1</span>
            </div>

            <h4 className="font-serif font-bold text-2xl text-white mb-2">Dónde vive cada dato en el uso de IA</h4>

            <div className="flex items-center gap-2 text-sm text-muted mb-4">
              <Calendar size={16} />
              <span>Realizada el viernes 11 de diciembre de 2026</span>
            </div>

            <p className="text-sm text-muted mb-4 leading-relaxed">
              Formación sobre el contexto en el uso de la inteligencia artificial, enfocada en organizar la información según su permanencia, propósito y nivel de control dentro del flujo de trabajo.
            </p>

            <div className="flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-white">
                <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                <span>Diferenciación entre el contexto temporal de una conversación y las instrucciones estables versionadas.</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white mt-1">
                <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                <span>Uso de documentación y RAG para políticas, requisitos, fuente, versión y permisos.</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white mt-1">
                <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                <span>Revisión del rol de herramientas y sistemas de registro para consultar información y mantener la autoridad transaccional.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Formación funcional con Inteligencia Artificial</h3>
          <div className="pill-tag" style={{ background: 'rgba(0, 188, 212, 0.12)', color: '#79dce8', borderColor: 'rgba(0, 188, 212, 0.3)' }}>
            <span>En curso</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-cyan">
                <Bot size={20} />
                <span>Plan de formación QSD de oficina</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Plan de formación en IA para el equipo de QA</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Plan de formación de IA de oficina para el equipo de QA, actualmente en curso. La participación se centra en apoyar con el material formativo y exponer uno de sus módulos sobre contexto, RAG y herramientas de Inteligencia Artificial.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Apoyo con material formativo para el plan de oficina.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Formación GDN utilizada como guía para preparar el material.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Exposición de un módulo sobre contexto, RAG y herramientas de IA.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/asesorias-qa-plan-formacion-ia.png"
                  alt="Diapositiva del plan de formación en Inteligencia Artificial para el equipo de QA"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Material de la sesión que presenta el itinerario de formación en IA para QA.</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Formación piloto de AI Engineering para QA</h3>
          <div className="pill-tag" style={{ background: 'rgba(74, 222, 128, 0.12)', color: '#8ee6b0', borderColor: 'rgba(74, 222, 128, 0.3)' }}>
            <span>Piloto realizado</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col gap-4" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#8ee6b0' }}>
                <Bot size={20} />
                <span>Formación GDNE para MetLife</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white">Piloto de AI Engineering para QA con MetLife</h4>

              <p className="text-sm text-muted leading-relaxed">
                Formación independiente del plan de oficina, dirigida exclusivamente a GDNE para las nuevas asignaciones de QA de MetLife. En su fase piloto participaron algunas personas de oficina y se obtuvieron resultados exitosos.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Iniciativa separada, con alcance formativo exclusivo para GDNE.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Fase piloto con participación de algunas personas de oficina.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Resultados exitosos en la primera formación piloto.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/asesorias-qa-piloto-ai-engineering-modulo-3.png"
                  alt="Diapositiva del módulo 3 sobre tools, skills, CLI y MCP del piloto de AI Engineering para QA"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Módulo 3 del piloto sobre tools, skills, CLI y MCP.</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Resultados del piloto de AI Engineering</h3>
          <div className="pill-tag" style={{ background: 'rgba(74, 222, 128, 0.12)', color: '#8ee6b0', borderColor: 'rgba(74, 222, 128, 0.3)' }}>
            <span>Piloto completado</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm font-semibold" style={{ color: '#8ee6b0' }}>
                <Users size={20} />
                <span>Formación y adopción agéntica</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Seis agentes creados durante la formación piloto</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Finalizó el piloto de formación de AI Engineering impartido a los primeros seis colaboradores, con perfiles junior, QA y de desarrollo, obteniendo resultados exitosos. Cada participante completó la formación creando su propio agente con la arquitectura enseñada. Además, ya aplican lo aprendido en sus respectivos proyectos y en otras plataformas, como GitHub Copilot.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Seis participantes finalizaron la formación con un agente propio.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Arquitectura agéntica aplicada a tareas de QA y automatización.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Aplicación de lo aprendido en proyectos y plataformas como GitHub Copilot.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/asesorias-qa-ai-engineering-piloto-seis-agentes.png"
                  alt="Infografía de la formación piloto AI Engineering con seis agentes creados por los participantes"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Resultados de la formación piloto: seis agentes creados con arquitectura agéntica.</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Participación en Greenhouse semanal de oficina</h3>
          <div className="pill-tag" style={{ background: 'rgba(0, 188, 212, 0.12)', color: '#79dce8', borderColor: 'rgba(0, 188, 212, 0.3)' }}>
            <span>Presentación realizada</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-cyan">
                <Bot size={20} />
                <span>Quality Engineering Agéntica</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Arquitectura de agentes para automatización con IA</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Participación en el Greenhouse semanal de oficina para presentar Quality Engineering Agéntica, una iniciativa de automatización con Inteligencia Artificial que se desarrolla actualmente junto al equipo de QA del proyecto. La sesión mostró cómo se genera una arquitectura de agentes para realizar tareas de automatización con IA.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Presentación realizada en el Greenhouse semanal de oficina.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Arquitectura de agentes aplicada a tareas de automatización QA.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Integración de Inteligencia Artificial en el flujo de automatización.</span>
                </div>
              </div>
            </div>

            <figure className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/asesorias-qa-greenhouse-quality-engineering-agentica.png"
                  alt="Diapositiva de Argus Quality Engineering Agéntica sobre una arquitectura de agentes para automatización QA"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <figcaption className="text-xs text-muted text-center mt-2 font-serif italic">Material presentado en el Greenhouse semanal de oficina sobre Quality Engineering Agéntica.</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Asesoría de Agentes e Inteligencia Artificial</h3>
          <div className="pill-tag" style={{ background: 'rgba(74, 222, 128, 0.12)', color: '#8ee6b0', borderColor: 'rgba(74, 222, 128, 0.3)' }}>
            <span>ProVida</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm font-semibold" style={{ color: '#8ee6b0' }}>
                <Bot size={20} />
                <span>Implementación de agentes con IA</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">Proyecto ProVida: asesoría para agentes e Inteligencia Artificial</h4>

              <div className="flex items-center gap-2 text-sm text-muted mb-4">
                <Calendar size={16} className="text-cyan" />
                <span>Miércoles 29 de Julio de 2026</span>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Asesoría técnica orientada a la implementación de agentes e Inteligencia Artificial para ProVida, considerando su aplicación dentro de los procesos de automatización y calidad del proyecto.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Revisión del contexto técnico y de la automatización existente.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} style={{ color: '#8ee6b0' }} />
                  <span>Definición de oportunidades para incorporar agentes e IA al flujo de trabajo.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/provida_agents_consulting.png"
                  alt="Evidencia de la asesoría para implementación de agentes e inteligencia artificial en ProVida"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Sesión de asesoría técnica para ProVida</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="glass-card mb-6 flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-xl">Implementaciones de Asesoría</h3>
          <div className="pill-tag" style={{ background: 'rgba(0, 114, 188, 0.15)', color: 'var(--brand-blue)', borderColor: 'rgba(0, 114, 188, 0.3)' }}>
            <span>Framework BHP</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex-col gap-6">
            <div className="flex-col">
              <div className="flex items-center gap-2 mb-2 text-sm text-cyan font-semibold">
                <Code2 size={20} />
                <span>Automatización web con IA</span>
              </div>

              <h4 className="font-serif font-bold text-2xl text-white mb-2">ArgusPy: framework Python para BHP</h4>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Creación de ArgusPy, el framework que utilizará BHP para automatizar pruebas web con Python e inteligencia artificial. La solución entrega una base profesional, reutilizable y preparada para acelerar el diseño, mantenimiento y ejecución de pruebas automatizadas.
              </p>

              <div className="flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Arquitectura con Python 3.10+, pytest, Playwright y Page Object Model reutilizable.</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white mt-1">
                  <CheckCircle2 size={16} className="text-cyan" />
                  <span>Configuración multiambiente, localizadores accesibles y reportes compatibles con Allure.</span>
                </div>
              </div>
            </div>

            <div className="flex-col items-center" style={{ width: '100%', maxWidth: '920px', alignSelf: 'center' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img
                  src="/arguspy_framework.png"
                  alt="Documentación del framework ArgusPy para automatización web con Python"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Evidencia de la estructura y características del framework ArgusPy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card mb-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-xl">Actividades de Consultoría e Innovación</h3>
          <div className="pill-tag" style={{ background: 'rgba(230, 182, 0, 0.15)', color: 'var(--brand-gold)', borderColor: 'rgba(230, 182, 0, 0.3)' }}>
            <span>Pendiente de Impl.</span>
          </div>
        </div>

        {/* Kosin Project Card */}
        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)' }}>
          <div className="flex gap-6 items-start" style={{ flexWrap: 'wrap-reverse' }}>
            
            {/* Project Details */}
            <div className="flex-col" style={{ flex: '2 1 400px' }}>
              <div className="flex items-center gap-2 mb-2 text-sm text-purple font-semibold">
                <Lightbulb size={20} />
                <span>Asesoría de Automatización con IA</span>
              </div>
              
              <h4 className="font-serif font-bold text-2xl text-white mb-2">Proyecto KOSIN: Planes de Prueba Automatizados</h4>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Calendar size={16} className="text-cyan" />
                  <span>Lunes 13 de Julio de 2026</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Users size={16} className="text-cyan" />
                  <span>Participantes: Anthony Rangel, Guillermo Ríos</span>
                </div>
              </div>

              <p className="text-sm text-muted mb-4 leading-relaxed">
                Asesoría técnica para el diseño e implementación de un flujo de trabajo automatizado que permita la 
                creación de planes de prueba optimizados mediante Inteligencia Artificial.
              </p>

              {/* Security and Implementation Note */}
              <div className="flex-col gap-3 p-4 rounded-2xl mb-4" style={{ background: 'rgba(230, 182, 0, 0.05)', border: '1px solid rgba(230, 182, 0, 0.15)' }}>
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-purple mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-white font-semibold mb-1">Evaluación de TestCraft</p>
                    <p className="text-muted">
                      Se planteó el uso de la herramienta <strong className="text-white">TestCraft</strong> adaptándola 
                      con variaciones de seguridad para ajustarse a las políticas y privacidad del proyecto KOSIN.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-purple font-semibold mt-2">
                <Clock size={14} />
                <span>Estado: Pendiente de implementación futura</span>
              </div>
            </div>

            {/* Screenshots */}
            <div className="flex-col items-center" style={{ flex: '1.2 1 300px', minWidth: '280px' }}>
              <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
                <img 
                  src="/kosin_consultation.png" 
                  alt="KOSIN Jira Ticket & Consultation Screenshot" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  style={{ display: 'block' }}
                />
              </div>
              <p className="text-xs text-muted text-center mt-2 font-serif italic">Seguimiento en Jira KOSIN con Anthony Rangel</p>
            </div>

          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Innovacion;
