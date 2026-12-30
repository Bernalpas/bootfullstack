

const servidorVivo = (req, res) => {
  res.json(
    {
      message: 'Servidor saludable y corriendo en el puerto ' + req.app.get('port')
    });
}


module.exports = {
  servidorVivo
}