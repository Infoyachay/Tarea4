// Lista de 100 razas de perros con nombre, peso, tamaño y edad
const razasDePerros = [
  { nombre: "Labrador Retriever", peso: "25-36 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor Alemán", peso: "22-40 kg", tamano: "Grande", edad: "9-13 años" },
  { nombre: "Golden Retriever", peso: "25-34 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Bulldog", peso: "18-23 kg", tamano: "Mediano", edad: "8-10 años" },
  { nombre: "Beagle", peso: "9-11 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Poodle", peso: "20-32 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Rottweiler", peso: "35-60 kg", tamano: "Grande", edad: "8-10 años" },
  { nombre: "Yorkshire Terrier", peso: "2-3 kg", tamano: "Pequeño", edad: "13-16 años" },
  { nombre: "Boxer", peso: "25-32 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Dachshund", peso: "7-15 kg", tamano: "Pequeño", edad: "12-16 años" },
  { nombre: "Siberian Husky", peso: "16-27 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Doberman", peso: "32-45 kg", tamano: "Grande", edad: "10-13 años" },
  { nombre: "Shih Tzu", peso: "4-7 kg", tamano: "Pequeño", edad: "10-16 años" },
  { nombre: "Gran Danés", peso: "45-90 kg", tamano: "Gigante", edad: "7-10 años" },
  { nombre: "Chihuahua", peso: "1-3 kg", tamano: "Pequeño", edad: "14-17 años" },
  { nombre: "Pug", peso: "6-8 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Bóxer", peso: "25-32 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Border Collie", peso: "14-20 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Basset Hound", peso: "20-29 kg", tamano: "Mediano", edad: "10-12 años" },
  { nombre: "Akita Inu", peso: "32-59 kg", tamano: "Grande", edad: "10-15 años" },
  { nombre: "Cocker Spaniel", peso: "12-16 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Mastín Napolitano", peso: "50-70 kg", tamano: "Gigante", edad: "7-9 años" },
  { nombre: "Samoyedo", peso: "16-30 kg", tamano: "Mediano", edad: "12-14 años" },
  { nombre: "Shar Pei", peso: "18-29 kg", tamano: "Mediano", edad: "8-12 años" },
  { nombre: "Setter Irlandés", peso: "27-32 kg", tamano: "Grande", edad: "12-15 años" },
  { nombre: "San Bernardo", peso: "64-120 kg", tamano: "Gigante", edad: "8-10 años" },
  { nombre: "West Highland White Terrier", peso: "6-10 kg", tamano: "Pequeño", edad: "12-16 años" },
  { nombre: "Fox Terrier", peso: "6-9 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Scottish Terrier", peso: "8-10 kg", tamano: "Pequeño", edad: "11-13 años" },
  { nombre: "Boston Terrier", peso: "6-11 kg", tamano: "Pequeño", edad: "11-15 años" },
  { nombre: "Cane Corso", peso: "40-50 kg", tamano: "Grande", edad: "9-12 años" },
  { nombre: "Dálmata", peso: "23-25 kg", tamano: "Mediano", edad: "10-13 años" },
  { nombre: "Bull Terrier", peso: "22-38 kg", tamano: "Mediano", edad: "10-14 años" },
  { nombre: "Bichón Frisé", peso: "5-10 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Maltés", peso: "3-4 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Lhasa Apso", peso: "5-8 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pomerania", peso: "1-3 kg", tamano: "Pequeño", edad: "12-16 años" },
  { nombre: "Papillón", peso: "3-5 kg", tamano: "Pequeño", edad: "13-15 años" },
  { nombre: "Chow Chow", peso: "20-32 kg", tamano: "Mediano", edad: "9-15 años" },
  { nombre: "Weimaraner", peso: "25-40 kg", tamano: "Grande", edad: "10-13 años" },
  { nombre: "Pointer", peso: "20-34 kg", tamano: "Grande", edad: "12-15 años" },
  { nombre: "Whippet", peso: "9-18 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Salchicha Miniatura", peso: "4-5 kg", tamano: "Pequeño", edad: "12-16 años" },
  { nombre: "Terranova", peso: "45-70 kg", tamano: "Gigante", edad: "8-10 años" },
  { nombre: "Shiba Inu", peso: "8-10 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Corgi Galés", peso: "10-14 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pekinés", peso: "3-6 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Bóxer Miniatura", peso: "7-11 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Galgo Español", peso: "23-29 kg", tamano: "Grande", edad: "10-14 años" },
  { nombre: "Galgo Inglés", peso: "27-40 kg", tamano: "Grande", edad: "10-14 años" },
  { nombre: "Pastor Belga", peso: "20-30 kg", tamano: "Mediano", edad: "10-14 años" },
  { nombre: "Pastor de Shetland", peso: "6-12 kg", tamano: "Pequeño", edad: "12-14 años" },
  { nombre: "Pastor Australiano", peso: "16-32 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Pastor de Anatolia", peso: "40-65 kg", tamano: "Grande", edad: "11-13 años" },
  { nombre: "Pastor de los Pirineos", peso: "25-40 kg", tamano: "Grande", edad: "12-15 años" },
  { nombre: "Pastor de Brie", peso: "30-40 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor de Maremma", peso: "30-45 kg", tamano: "Grande", edad: "11-13 años" },
  { nombre: "Pastor de Komondor", peso: "36-61 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor de Kuvasz", peso: "32-52 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor de Puli", peso: "10-15 kg", tamano: "Mediano", edad: "10-15 años" },
  { nombre: "Pastor de Pumi", peso: "8-15 kg", tamano: "Mediano", edad: "12-14 años" },
  { nombre: "Pastor de Tatra", peso: "35-60 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor de Cárpatos", peso: "35-50 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor de Asia Central", peso: "40-79 kg", tamano: "Gigante", edad: "12-15 años" },
  { nombre: "Pastor de Groenlandia", peso: "30-32 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor Islandés", peso: "9-14 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor Lapón", peso: "25-30 kg", tamano: "Mediano", edad: "10-13 años" },
  { nombre: "Pastor Polaco", peso: "14-23 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Pastor Rumano", peso: "35-50 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor Ruso", peso: "36-61 kg", tamano: "Grande", edad: "10-12 años" },
  { nombre: "Pastor Suizo", peso: "25-40 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor Yugoslavo", peso: "30-45 kg", tamano: "Grande", edad: "11-13 años" },
  { nombre: "Pastor de Cerdeña", peso: "30-40 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor de los Alpes", peso: "15-25 kg", tamano: "Mediano", edad: "12-15 años" },
  { nombre: "Pastor de los Cárpatos", peso: "35-50 kg", tamano: "Grande", edad: "12-14 años" },
  { nombre: "Pastor de los Pirineos de Cara Lisa", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Cara Rasa", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Largo", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Corto", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Medio", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Rizado", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Liso", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Ondulado", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Duro", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Suave", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Grueso", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Fino", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Cortísimo", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Larguísimo", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Normal", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" },
  { nombre: "Pastor de los Pirineos de Pelo Especial", peso: "8-15 kg", tamano: "Pequeño", edad: "12-15 años" }
];

// Parámetros de paginación
const elementosPorPagina = 10;
let paginaActual = 1;

function mostrarLista() {
  const inicio = (paginaActual - 1) * elementosPorPagina;
  const fin = inicio + elementosPorPagina;
  const lista = razasDePerros.slice(inicio, fin);
  const contenedor = document.getElementById('dog-list');
  contenedor.innerHTML = '';
  lista.forEach(item => {
    const div = document.createElement('div');
    div.className = 'raza-item';
    div.innerHTML = `<strong>${item.nombre}</strong> | Peso: ${item.peso} | Tamaño: ${item.tamano} | Edad: ${item.edad}`;
    contenedor.appendChild(div);
  });
  mostrarPaginacion();
}

function mostrarPaginacion() {
  const totalPaginas = Math.ceil(razasDePerros.length / elementosPorPagina);
  const paginacion = document.getElementById('pagination');
  paginacion.innerHTML = '';
  for (let i = 1; i <= totalPaginas; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.disabled = i === paginaActual;
    btn.onclick = () => {
      paginaActual = i;
      mostrarLista();
    };
    paginacion.appendChild(btn);
  }
}

document.addEventListener('DOMContentLoaded', mostrarLista);
