const Trabajador = require('../models/Trabajador');

const login = async (req, res) => {
  try {
    const { dni, password, rol } = req.body;
    console.log('🔐 Intentando login con DNI:', dni, 'y rol:', rol);
    
    // Buscar trabajador por DNI y rol
    const trabajador = await Trabajador.findOne({ dni, rol });
    console.log('👤 Trabajador encontrado:', trabajador);
    
    if (!trabajador) {
      console.log('❌ Trabajador no encontrado para el rol especificado');
      // Si no se encuentra por rol, buscar cualquier trabajador con ese DNI
      const cualquierTrabajador = await Trabajador.findOne({ dni });
      if (cualquierTrabajador) {
        console.log('👤 Se encontró un trabajador con ese DNI pero diferente rol. Usando ese.');
        if (cualquierTrabajador.password === password) {
          console.log('✅ Login exitoso (usando trabajador encontrado)');
          return res.json({ 
            message: 'Login exitoso', 
            trabajador: { id: cualquierTrabajador._id, nombre: cualquierTrabajador.nombre, rol: cualquierTrabajador.rol, dni: cualquierTrabajador.dni },
            token: `fake-token-${cualquierTrabajador._id}` 
          });
        }
      }
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    
    console.log('🔑 Contraseña recibida:', password);
    console.log('🔑 Contraseña en BD:', trabajador.password);
    console.log('🔑 Coinciden:', trabajador.password === password);
    
    if (trabajador.password !== password) {
      console.log('❌ Contraseña incorrecta');
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }
    
    console.log('✅ Login exitoso');
    res.json({ 
      message: 'Login exitoso', 
      trabajador: { id: trabajador._id, nombre: trabajador.nombre, rol: trabajador.rol, dni: trabajador.dni },
      token: `fake-token-${trabajador._id}` 
    });
  } catch (error) {
    console.error('❌ Error en login:', error);
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

const register = async (req, res) => {
  try {
    const nuevoTrabajador = new Trabajador(req.body);
    await nuevoTrabajador.save();
    res.status(201).json({ message: 'Trabajador registrado exitosamente', trabajador: nuevoTrabajador });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

module.exports = { login, register };
