export const getAllDados = (req, res) =>{
    console.log("Função getDados foi chamada!")
    res.json(sampleDados);
    
};

export const criar = (req, res) => {
    const { nome, porcoes, ingredientes, preparo } = req.body;

    if (!nome || !porcoes || !ingredientes || !preparo) {
        return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const novaReceita = {
        id: sampleDados.length + 1, 
        nome,
        porcoes,
        ingredientes,
        preparo
    };

    sampleDados.push(novaReceita); 

    res.status(201).json(novaReceita);
};

export const update = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, porcoes, ingredientes, preparo } = req.body;
  
    const index = sampleDados.findIndex(r => r.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Receita não encontrada" });
    }
  
    sampleDados[index] = {
      id,
      nome,
      porcoes,
      ingredientes,
      preparo
    };
  
    res.json(sampleDados[index]);
  };

export const deleteReceita = (req, res) => {
  const id = parseInt(req.params.id); 
  const index = sampleDados.findIndex(r => r.id === id); 

  if (index === -1) {
    return res.status(404).json({ error: "Receita não encontrada" }); 
  }

  sampleDados.splice(index, 1); 

  res.json({ message: "Receita deletada com sucesso" });
};