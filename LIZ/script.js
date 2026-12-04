
function comprar(producto) {
    let mensaje = "¡Hola! Me interesa conocer más sobre " + producto;

    let numero = "5540366347";

    let enlace = "https://wa.me/" + numero +
        "?text=" + encodeURIComponent(mensaje);

    window.open(enlace, "_blank");
}
