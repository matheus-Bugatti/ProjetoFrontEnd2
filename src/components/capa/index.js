import estilos from './Capa.module.css';

export default function Capa() {
    return (
        <section className={estilos.secaoCapa}>
            <div className={estilos.texto}>
                <h2>Seus itens favoritos</h2>
                <h1>Agora à venda</h1>
            </div>
        </section>
    )
}