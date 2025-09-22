export const getAllDados = (req, res) =>{
    console.log("Iniciando Autenticação")
    res.json(sampleData);
    
  };
  
  export const cadastrarUser = (req, res) => {
    const { username, password} = req.body;
  
    if (!username || !password) {
        return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }
  
    const novoUser = {
        id: sampleData.length + 1, 
        username,
        password
  };
  
    sampleData.push(novoUser); 
  
    res.status(201).json(novoUser);
  };