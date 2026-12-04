const secoes = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-top a, .nav-bottom a");

const observador = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((link) => {
            link.classList.toggle(
                "ativo",
                link.getAttribute("href") === "#" + entrada.target.id
            );
            });
        }
        });
    },
    { threshold: 0.5 }
);

secoes.forEach((secao) => observador.observe(secao));

const form = document.querySelector(".formulario");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = form.nome.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (nome === "" || mensagem === "") {
        msg.textContent = "Preencha todos os campos.";
        msg.className = "form-msg erro";
        return;
    }

    msg.textContent = `Obrigada, ${nome}! Mensagem enviada (simulação).`;
    msg.className = "form-msg sucesso";
    form.reset();
});