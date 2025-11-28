// rfc intro

// Appi fetch (nativo de js)
// fetc(endpoint)

// Guardar una variable de estado provoca que react revalue y renderize el componente

// Variables de estado simpre top
import { useState, useEffect, useEffectEvent, useCallback } from "react";
import { useFetch } from "../hooks/useFetch";
// Import estilos
import './AsignaturaLista.css'
import { use } from "react";

export default function AsignaturasLista() {
  const [url,setUrl] = useState('http://localhost:3000/asignaturas');
  const [asignaturas, setAssignaturas] = useState([]);

  const {datos} = useFetch(url);

  const fetchAsignaturas = useCallback(async () =>{
    const response = await fetch(url);

    if(!response.ok){
      console.log("Error al cargar la db: ",response.status);
    }

    const json = await response.json();

    setAssignaturas(json);
  },[url]);

  // useEffect(() => {
  //   fetch(url) // Tarea asyncrona que devuleve una promesa
  //     .then((resonse) => resonse.json())
  //     .then(json => setAssignaturas(json));
  // }, [url]); //  2 argumentos, 1 función , 1 Array de dependenciuas
  // // El array de dependencias marca quien puede revaluar el componente

  useEffect(()=>{
    fetchAsignaturas();
  },[fetchAsignaturas]);

  return (
    <div className="asignatura_lista">
      <h2>Listado de asignaturas</h2>
      <ul>
        {
          asignaturas.map((asignatura)=>(
            <li key={asignatura.id}>
              <h3>{asignatura.nombre}</h3>
              <p>Horas Totales: {asignatura.horas_totales}</p>
            </li>
          ))
        }
      </ul>
      <div className="filtros">
        <button onClick={()=>setUrl('http://localhost:3000/asignaturas?idioma=Ingles')}>Ingles</button>
        <button onClick={()=>setUrl('http://localhost:3000/asignaturas')}>Todos</button>
      </div>
    </div>
  );
}
