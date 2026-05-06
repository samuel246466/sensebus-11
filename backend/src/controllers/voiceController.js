import interpretar from "../services/ia/interpretador.js";

export default async (req, res) => {
  const { texto } = req.body;

  try {
    const resultado = await interpretar(texto);
    res.json(resultado);
  } catch (err) {
    try {
  const resultado = await interpretar(texto);
  res.json(resultado);
} catch (err) {
  console.error(err); // MOSTRA O ERRO REAL NO TERMINAL
  res.status(500).json({ erro: err.message });
}
  }
};