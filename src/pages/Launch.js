import getData from '../utils/getData';

const Launch = async () => {
   
    const id = location.hash.slice(2); 
    const launch = await getData(id);
    const failures = launch.failures.length > 0 
    ? launch.failures.map(f => f.reason).join(', ')
    : 'Ninguna';

    const view = `
    <div class="Rocket-inner">
        <article class="Rocket-card">
            <img src="${launch.links.patch.small}" alt="${launch.name}">
            <h2>${launch.name}</h2>
        </article>

        <article class="Rocket-card">
            <h3>Fallas: ${failures}</h3>
            <h3>Detalle: ${launch.details? launch.details : "No hay detalles"}</h3>
            <h3>Numeros de vuelo: ${launch.flight_number}</h3>
            <h3>Fecha y hora de despegue: ${new Date(launch.date_utc).toLocaleString()}</h3> 
        </article>
    </div>
    `;
    return view;
};

export default Launch;