// =========================================
// BOTON MUSICA
// =========================================

// Cambia esta URL por la canción real
const musicURL =
"https://www.youtube.com/watch?v=SXcFYnHSG08";

const musicBtn =
document.getElementById(
    "musicBtn"
);

if(musicBtn){

    musicBtn.addEventListener(
        "click",
        ()=>{

            window.open(
                musicURL,
                "_blank"
            );

        }
    );

}

// =========================================
// CARTA MAQUINA DE ESCRIBIR
// =========================================

const texto = `

Hola mi amor ❤️

Hoy celebramos tu cumpleaños
y quiero agradecerte por cada
momento compartido.

Tu sonrisa ilumina mis días,
tus abrazos me dan calma
y tu existencia hace el mundo
un lugar más bonito.

Gracias por ser tú.

Feliz cumpleaños Ally.

Te amo muchísimo ❤️

`;

const typedText =
document.getElementById(
    "typed-text"
);

let index = 0;

function escribir(){

    if(
        typedText &&
        index < texto.length
    ){

        typedText.innerHTML +=
        texto.charAt(index);

        index++;

        setTimeout(
            escribir,
            40
        );

    }

}

window.addEventListener(
    "load",
    escribir
);

// =========================================
// CORAZONES
// =========================================

function crearCorazon(){

    const heart =
    document.createElement(
        "div"
    );

    heart.className =
    "heart";

    heart.innerHTML =
    "💖";

    heart.style.left =
    Math.random()*100
    + "vw";

    heart.style.fontSize =
    (Math.random()*20+15)
    + "px";

    heart.style.animationDuration =
    (Math.random()*4+5)
    + "s";

    document
        .querySelector(
            ".hearts-container"
        )
        ?.appendChild(
            heart
        );

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(
    crearCorazon,
    800
);

// =========================================
// LUCIERNAGAS
// =========================================

function crearLuciernaga(){

    const firefly =
    document.createElement(
        "div"
    );

    firefly.className =
    "firefly";

    firefly.style.left =
    Math.random()*100
    + "vw";

    firefly.style.top =
    Math.random()*100
    + "vh";

    firefly.style.animationDuration =
    (Math.random()*8+6)
    + "s";

    document
        .querySelector(
            ".fireflies"
        )
        ?.appendChild(
            firefly
        );

    setTimeout(()=>{

        firefly.remove();

    },14000);

}

setInterval(
    crearLuciernaga,
    500
);

// =========================================
// TULIPANES
// =========================================

const tulipanes =
document.querySelectorAll(
    ".tulipan"
);

const modal =
document.getElementById(
    "modalTulipan"
);

const mensajeTulipan =
document.getElementById(
    "mensajeTulipan"
);

const cerrarTulipan =
document.getElementById(
    "cerrarTulipan"
);

const descubiertosSpan =
document.getElementById(
    "descubiertos"
);

const mensajeFinal =
document.getElementById(
    "mensajeFinalJardin"
);

let descubiertos = 0;

tulipanes.forEach(
    tulipan=>{

        tulipan.addEventListener(
            "click",
            ()=>{

                if(
                    mensajeTulipan
                ){

                    mensajeTulipan
                    .textContent =
                    tulipan.dataset.msg;

                }

                if(modal){

                    modal.style.display =
                    "flex";

                }

                if(
                    !tulipan
                    .classList
                    .contains(
                        "descubierto"
                    )
                ){

                    tulipan
                    .classList
                    .add(
                        "descubierto"
                    );

                    descubiertos++;

                    if(
                        descubiertosSpan
                    ){

                        descubiertosSpan
                        .textContent =
                        descubiertos;

                    }

                    crearPetalos(
                        tulipan
                    );

                    if(
                        descubiertos
                        === 12
                    ){

                        if(
                            mensajeFinal
                        ){

                            mensajeFinal
                            .style.display =
                            "block";

                        }

                        confetti({

                            particleCount:
                            300,

                            spread:
                            180

                        });

                    }

                }

            }
        );

    }
);

if(cerrarTulipan){

    cerrarTulipan
    .addEventListener(
        "click",
        ()=>{

            if(modal){

                modal.style.display =
                "none";

            }

        }
    );

}

window.addEventListener(
    "click",
    e=>{

        if(
            e.target === modal
        ){

            modal.style.display =
            "none";

        }

    }
);

// =========================================
// PETALOS
// =========================================

function crearPetalos(
    tulipan
){

    const rect =
    tulipan
    .getBoundingClientRect();

    for(
        let i=0;
        i<12;
        i++
    ){

        const petalo =
        document
        .createElement(
            "div"
        );

        petalo.innerHTML =
        "🌸";

        petalo.style.position =
        "fixed";

        petalo.style.left =
        rect.left + "px";

        petalo.style.top =
        rect.top + "px";

        petalo.style.zIndex =
        "9999";

        petalo.style.fontSize =
        "22px";

        document.body
        .appendChild(
            petalo
        );

        const x =
        Math.random()*250
        -125;

        const y =
        Math.random()*250
        -125;

        petalo.animate(

            [

                {
                    transform:
                    "translate(0,0)",
                    opacity:1
                },

                {
                    transform:
                    `translate(${x}px,${y}px)`,
                    opacity:0
                }

            ],

            {
                duration:1500
            }

        );

        setTimeout(()=>{

            petalo.remove();

        },1500);

    }

}

// =========================================
// MODAL FOTOS
// =========================================

const photoModal =
document.getElementById(
    "photoModal"
);

const photoModalImg =
document.getElementById(
    "photoModalImg"
);

const closePhoto =
document.getElementById(
    "closePhoto"
);

document
.querySelectorAll(
    ".carousel img"
)
.forEach(
    img=>{

        img.addEventListener(
            "click",
            ()=>{

                if(
                    photoModal &&
                    photoModalImg
                ){

                    photoModal
                    .style.display =
                    "flex";

                    photoModalImg.src =
                    img.src;

                }

            }
        );

    }
);

if(closePhoto){

    closePhoto.addEventListener(
        "click",
        ()=>{

            if(photoModal){

                photoModal
                .style.display =
                "none";

            }

        }
    );

}

// =========================================
// LIBRO ENCANTADO
// =========================================

const book =
document.querySelector(
    ".book-cover"
);

const bookContent =
document.querySelector(
    ".book-content"
);

if(
    book &&
    bookContent
){

    book.addEventListener(
        "click",
        ()=>{

            bookContent.style.display =

            bookContent
            .style.display ===
            "block"

            ? "none"

            : "block";

        }
    );

}

// =========================================
// FINAL CINEMATOGRAFICO
// =========================================

const confettiBtn =
document.getElementById(
    "confettiBtn"
);

if(confettiBtn){

    confettiBtn
    .addEventListener(
        "click",
        ()=>{

            confetti({

                particleCount:
                300,

                spread:
                180,

                origin:{
                    y:.6
                }

            });

            mostrarFinal();

        }
    );

}

function mostrarFinal(){

    const capa =
    document
    .createElement(
        "div"
    );

    capa.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.75);
        display:flex;
        justify-content:center;
        align-items:center;
        text-align:center;
        z-index:999999;
        padding:20px;
    `;

    capa.innerHTML = `
        <div style="
            max-width:700px;
            color:white;
        ">

            <h1 style="
                font-size:3rem;
                margin-bottom:20px;
            ">
                Feliz Cumpleaños Ally ❤️
            </h1>

            <p style="
                font-size:1.2rem;
                line-height:1.8;
            ">
                Gracias por convertir
                mis días en magia ✨
            </p>

        </div>
    `;

    document.body
    .appendChild(
        capa
    );

    setTimeout(()=>{

        capa.remove();

    },5000);

}