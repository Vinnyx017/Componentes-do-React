import React from 'react';
// Componente Button que recebe uma prop 'label'
function Button({ label }) {
  return (
    <button>
      {label}
    </button>
);
}
// Componente principal da aplicação
function App() {
return (
  <div>
    {/* Usando o componente Button e passando
    diferentes valores para a prop 'label' */}
    <Button label="Clique Aqui" />
    <Button label="Enviar" />
    <Button label="Cancelar" />
</div>
);
}

export default App;