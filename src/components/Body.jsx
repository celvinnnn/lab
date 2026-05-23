import Card from "./Card";

function Body({ guitarras, onAgregar}) {
    return (
        <main className="container-xl mt-5">
            <h2 className="text-center"></h2>
            <div className="row mt-5">
                {guitarras.map((guitarra) => (
                    <Card
                    key={guitarra.id}
                    guitarra={guitarra}
                    onAgregar={onAgregar}
                    />
                ))}
            </div>
        </main>
    );
}

export default Body;