import React, { useState, useEffect } from 'react';
import './App.css';
import Card from './components/Card';
import UserProfile from './components/UserProfile';
import ImageGallery from './components/ImageGallery';

const App = () => {
    const [nombre, setNombre] = useState('Usuario');
    const [contador, setContador] = useState(0);
    const [terminoBusqueda, setTerminoBusqueda] = useState('');
    const [elementos, setElementos] = useState(['Gato', 'Perro', 'Loro', 'Hurón']);

    useEffect(() => {
        const idIntervalo = setInterval(() => {
            setContador(prev => prev + 1);
        }, 1000);
        return () => clearInterval(idIntervalo);
    }, []);

    const perfil = { nombreUsuario: 'martin_sanch', seguidores: 101 };
    const { nombreUsuario, seguidores } = perfil;
    
    const animalesNuevos = ['Tortuga', 'León', 'Tigre', 'Puma'];

    const agregarElemento = (nuevoElemento) => {
        setElementos([...elementos, nuevoElemento]);
    };

    const handleAgregarElemento = () => {
        let nuevoElemento = animalesNuevos[Math.floor(Math.random() * animalesNuevos.length)];
        agregarElemento(nuevoElemento);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Examen Primer Parcial</h1>
            </header>

            <Card title={`¡Hola, ${nombre}!`}>
                <input
                    type="text"
                    placeholder="Escribe tu nombre"
                    className="form-control"
                    onChange={(e) => setNombre(e.target.value || 'Usuario')}
                />
            </Card>

            <Card title="Contador">
                <h2 className="timer">{contador}</h2>
            </Card>

            <Card title="Cargar Datos con Fetch">
                <UserProfile />
            </Card>

            <Card title="Galería de Imágenes">
                <ImageGallery />
            </Card>

            <Card title="Objeto">
                <p>Usuario: {nombreUsuario}</p>
                <p>Seguidores: {seguidores}</p>
            </Card>

            <Card title="Lista de Animales">
                <input
                    type="text"
                    placeholder="Filtra la lista..."
                    className="form-control filter-input"
                    onChange={(e) => setTerminoBusqueda(e.target.value)}
                />
                <button onClick={handleAgregarElemento} className="btn btn-secondary mt-2">
                    Agregar Animal Aleatorio
                </button>
                <ul className="list-group mt-3 item-list">
                    {elementos
                        .filter(elemento =>
                            elemento.toLowerCase().includes(terminoBusqueda.toLowerCase())
                        )
                        .map((elemento, indice) => (
                            <li key={indice} className="list-group-item">{elemento}</li>
                        ))
                    }
                </ul>
            </Card>
        </div>
    );
};

export default App;
