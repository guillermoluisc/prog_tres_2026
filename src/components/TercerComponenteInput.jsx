function TercerComponenteInput(props) {
    return (
        <>
        <input type="text" name="primerInput" id="primerInput" value={props.user} onChange={(e) => props.onUserChange(e.target.value)} />
        <button onClick={() => props.onUserChange('')}>Limpiar Input</button>
        <button onClick={() => props.onLabelChange(props.user)}>Guardar  valor</button>
        <h1>Valor del Input: {props.text}</h1>
        </>
    )
}

export default TercerComponenteInput