import "./App.css";
import Encabezado from "./componentes/Encabezado";
import TarjetaTestimonio from "./componentes/TarjetaTestimonios";
function App() {
  return (
    <main className="contenedor">
      <Encabezado />
      <section className="lista-testimonios">
        <TarjetaTestimonio
          imagen="/img/yars-revenge.jpg"
          alt="Portada del videojuego Yars' Revenge"
          titulo="Yars’ Revenge"
          subtitulo="Shooter clásico en Atari 2600"
          texto="Me encanta cómo Yars’ Revenge mezcla acción arcade con una estética retro inolvidable. Es uno de esos juegos
          que siguen sorprendiendo por su creatividad y ritmo."
        />
        <TarjetaTestimonio
          imagen="/img/defender.jpg"
          alt="Portada del videojuego Defender"
          titulo="Defender"
          subtitulo="Arcade espacial en Atari 2600"
          texto="Defender transmite tensión y velocidad desde el primer segundo. Su ambientación sci-fi y su jugabilidad intensa
          lo convierten en un clásico imprescindible."
        />
        <TarjetaTestimonio
          imagen="/img/pitfall.jpg"
          alt="Portada del videojuego Pitfall"
          titulo="Pitfall!"
          subtitulo="Aventura y plataformas en Atari 2600"
          texto="Pitfall! demuestra que con una idea simple se puede crear una aventura legendaria. Explorar, saltar y esquivar
          peligros sigue siendo divertido incluso hoy."
        />
        <TarjetaTestimonio
          imagen= "/img/missile.PNG"
          alt= "Portada del videojuego Missile Command"
          titulo="Missile Command"
          subtitulo="Aventura y plataformas en Atari 2600"
          texto="Missile Command demuestra que los juegos clásicos siguen siendo entretenidos. Su tensión constante hace que 
          quiera jugar una partida más."
        />
      </section>
    </main>
  );
}
export default App;