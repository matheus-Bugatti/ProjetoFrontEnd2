import estilos from './Produtos.module.css'

export default function Produtos() {
    return (
        <section id='produto' className={estilos.apresentacao}>
            <div className={estilos.titulos}>
                <h2>Nossos Produtos</h2>
                <p>
                    Aqui, reunimos todos os itens amaldiçoados da terra, trazendo diversas quantidades e tipos de efeitos, sendo eles positivos, negativos ou até irrelevantes, dessa forma sendo possível utiliza-los para qualquer serviço que desejar
                </p>
                <p>
                    Autencidade garantida | Envio rápido e seguro.
                </p>
            </div>
            <section className={estilos.produtos}>
                <div className={estilos.grid_prods}>
                    <div className={estilos.card_coisa}>
                        <span className={estilos.selo}>
                            Mais vendido
                        </span>
                        <div className={estilos.card_inside}>
                            <picture className={estilos.img_prod}>
                                <img src='./Cthulhu.webp'></img>
                            </picture>
                            <div className={estilos.nome_preco}>
                                <h3>Estatua de Cthulhu</h3>
                                <p className={estilos.preco}>
                                    R$3Milhões e 10 homicídios
                                </p>
                                <button className={estilos.botao}>Adquirir agora</button>
                            </div>
                        </div>
                    </div>
                    <div className={estilos.card_coisa}>
                        <div className={estilos.card_inside}>
                            <picture className={estilos.img_prod}>
                                <img src='./Sino.jpg'></img>
                            </picture>
                            <div className={estilos.nome_preco}>
                                <h3>Sino</h3>
                                <p className={estilos.preco}>
                                    R$10milhões
                                </p>
                                <button className={estilos.botao}>Adquirir agora</button>
                            </div>
                        </div>
                    </div>
                    <div className={estilos.card_coisa}>
                        <div className={estilos.card_inside}>
                            <picture className={estilos.img_prod}>
                                <img src='./Necronomicon.webp'></img>
                            </picture>
                            <div className={estilos.nome_preco}>
                                <h3>Necronomicon</h3>
                                <p className={estilos.preco}>
                                    R$5Milhões e certificado LPMM (Logistica Profissionalizante de Magias e Maldições)
                                </p>
                                <button className={estilos.botao}>Adquirir agora</button>
                            </div>
                        </div>
                    </div>
                    <div className={estilos.card_coisa}>
                        <div className={estilos.card_inside}>
                            <picture className={estilos.img_prod}>
                                <img src='./Necronomicon.webp'></img>
                            </picture>
                            <div className={estilos.nome_preco}>
                                <h3>Necronomicon</h3>
                                <p className={estilos.preco}>
                                    R$5Milhões e certificado LPMM (Logistica Profissionalizante de Magias e Maldições)
                                </p>
                                <button className={estilos.botao}>Adquirir agora</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </section>
    )
}