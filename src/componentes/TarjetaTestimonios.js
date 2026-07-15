function TarjetaTestimonio(props) {
    return (
        <article className="tarjeta-testimonio">
            <img
                src={props.imagen}
                alt={props.alt}
                className="imagen-juego"
            />
            <div className="contenido-testimonio">
                <h2>{props.titulo}</h2>
                <p className="subtitulo">{props.subtitulo}</p>
                <div className="linea"></div>
                <p className="texto">"{props.texto}"</p>
            </div>
        </article>
    );
}
export default TarjetaTestimonio;