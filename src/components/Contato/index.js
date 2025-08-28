import estilos from './Contato.module.css'

export default function Contato() {
    return (
        <section id={estilos.contato}>
            <div className={estilos.contato}>
                <h2>Fale Conosco</h2>
                <p>
                    Não perca tempo, venha conhecer uma das nossas lojas ou entre em contato através das nossas redes sociais ou da central de atendimento
                </p>
                <div className={estilos.central_redes}>
                    <div className={estilos.bloco_contato}>
                        <h4>Contato</h4>
                        <ul>
                            <li>
                                <picture>
                                    <img className={estilos.invert} src='location.svg' alt='localização' />
                                </picture> Caraguatatuba - SP
                            </li>
                            <li>
                                <picture>
                                    <img className={estilos.invert} src='call.svg' alt='telefone' />
                                </picture> (12) 99999-9999
                            </li>
                            <li>
                                <picture>
                                    <img className={estilos.invert} src='mail.svg' alt='mail' />
                                </picture> bugatti8064@bugCPTM.com.ch
                            </li>
                            {/* <li>
                                <picture>
                                    <img src='share-social.svg' alt='share' />
                                </picture> Compartilha
                            </li> */}
                        </ul>
                    </div>
                    <div className={estilos.bloco_contato}>
                        <h4>Redes Sociais</h4>
                        <ul>
                            <li>
                                <picture>
                                    <img className={estilos.invert} src='logo-facebook.svg' alt='Facebook' />
                                </picture> /Bugatti8064
                            </li>

                            <li>
                                <picture>
                                    <img className={estilos.invert} src='logo-instagram.svg' alt='Instagram' />
                                </picture> @Bugatti8064
                            </li>

                            <li>
                                <picture>
                                    <img className={estilos.invert} src='logo-twitter.svg' alt='Twitter' />
                                </picture> @Bugatti8064
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section >
    )
}