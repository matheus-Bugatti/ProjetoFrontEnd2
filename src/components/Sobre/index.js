import estilos from './Sobre.module.css'

export default function Sobre() {
    return (
        <section id={estilos.sobre} className={estilos.sobre}>
            <div className={estilos.center}>
                <h2>Sobre Nós</h2>
                <p>Fundada em 1915</p>
                <div className={estilos.elementos_sobre}>
                    <picture>
                        <img src='loja.webp' alt='Nossa loja' />
                    </picture>
                    <div className={estilos.sobre_elementos}>
                        <h4>Nossas Filiais</h4>
                        <p>Hoje temos Dez filiais pelo Brasil</p>
                    </div>
                    <div className={estilos.sobre_elementos}>
                        <h4>Atendimento individual</h4>
                        <p>Nossa equipe é treinada para te atender</p>
                    </div>
                    <picture>
                        <img src='atendimento.jpg' alt='Atendimento' />
                    </picture>
                </div>
            </div>
        </section>
    )
}