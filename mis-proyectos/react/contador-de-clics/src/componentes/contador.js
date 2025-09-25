import React from "react";
import '../hojas de estilos/contador.css';
function contador({ numclics }) {
    return(
        <div className="contador">
            {numclics}

        </div>

    );
}

export default contador;