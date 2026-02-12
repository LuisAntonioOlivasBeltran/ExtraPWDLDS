import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css';
import logoIzquierda from './assets/LogoUasCF.png';
import alumnos from './assets/alumnos.jpg';
import edificio1 from './assets/EDIFICIO_UAS.jpg';

/* Componente principal de la página de inicio */
function Inicio({ onContinuar }) {
  const navigate = useNavigate();

  /* Renderiza la interfaz: header, subtítulo, menú, contenido principal y footer */
  return (
    <div className="inicio-bg">
      {/* Header con logo y título */}
      <div className="inicio-header">
        <img src={logoIzquierda} alt="Logo" className="inicio-logo" />
        <h2 className="inicio-title">Sistema de Alta y Registro Académico</h2>
      </div>
      {/* Subtítulo institucional */}
      <div className="inicio-subtitle">
        <p className='texto-subtitle'>  Facultad de Informática Culiacán </p> 
      </div>
      {/* Menú de navegación */}
      <div className="inicio-menu">
        <div className="inicio-menu-opcion">Página Inicio</div>
        <div
          className="inicio-menu-opcion"
          onClick={() => navigate('/agregarAlumno')}
          style={{ cursor: 'pointer' }}
        >
          Nuevo Alumno
        </div>
        <div
          className="inicio-menu-opcion"
          onClick={() => navigate('/buscarAlumno')}
          style={{ cursor: 'pointer' }}
        > 
          Visualizar Alumnos
        </div>
      </div>
      {/* Contenido principal: texto institucional e imágenes */}
      <div className="inicio-content">
        <div className="inicio-text">
          <h1><b>"Has ingresado al portal administrativo de la Facultad de Informática"</b></h1>
          <p>
            Utiliza las herramientas integradas para registrar nuevos perfiles, localizar expedientes y administrar la depuración o baja de registros en la base de datos central.
          </p>
          <p>
            Este portal ofrece un entorno seguro y optimizado para la administración de datos académicos de alto nivel.
          </p>
        </div>
        <div className="inicio-images">
          <img src={edificio1} alt="Edificio UAS" className="inicio-img" />
          <img src={alumnos} alt="Alumnos" className="inicio-img" />
        </div>
      </div>
      {/* Footer institucional */}
      <footer className="inicio-footer">
        © 2026 Facultad De Informática Culiacán. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default Inicio;