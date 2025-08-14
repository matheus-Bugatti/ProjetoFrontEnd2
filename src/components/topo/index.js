import estilos from './Topo.module.css'

export default function Topo() {
    return (
        <div className={estilos.topo}>
            <picture className={estilos.logoTopo}>
                <a href='#'><img src='./logo.svg' /></a>
            </picture>
            <nav className={estilos.navTopo}>
                <a href="#produto">Produtos</a>
                <a href="#">Sobre</a>
                <a href="#">Contato</a>
            </nav>
        </div>
    )
}