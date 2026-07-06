
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// Import models
const Area = require('./src/models/Area');
const Trabajador = require('./src/models/Trabajador');
const Campana = require('./src/models/Campana');
const Asistencia = require('./src/models/Asistencia');

// Connect to DB
const connectDB = async () =&gt; {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Seed data
const seedData = async () =&gt; {
  try {
    // Clear existing data
    await Area.deleteMany({});
    await Trabajador.deleteMany({});
    await Campana.deleteMany({});
    await Asistencia.deleteMany({});

    console.log('Cleared existing data');

    // Create areas
    const areas = await Area.create([
      { nombre: 'Producción', descripcion: 'Área de producción y manufactura' },
      { nombre: 'Logística', descripcion: 'Área de logística y almacén' },
      { nombre: 'Administración', descripcion: 'Área administrativa y oficinas' },
      { nombre: 'Mantenimiento', descripcion: 'Área de mantenimiento industrial' },
      { nombre: 'Calidad', descripcion: 'Área de control de calidad' },
    ]);

    console.log('Areas created');

    // Create trabajadores
    const trabajadores = await Trabajador.create([
      {
        nombre: 'Juan Pérez',
        dni: '12345678',
        email: 'juan.perez@empresa.com',
        password: '123456',
        rol: 'Trabajador',
        areaId: areas[0]._id,
      },
      {
        nombre: 'María López',
        dni: '87654321',
        email: 'maria.lopez@empresa.com',
        password: '123456',
        rol: 'Trabajador',
        areaId: areas[1]._id,
      },
      {
        nombre: 'Carlos Gómez',
        dni: '67890123',
        email: 'carlos.gomez@empresa.com',
        password: '123456',
        rol: 'Responsable',
        areaId: areas[2]._id,
      },
      {
        nombre: 'Ana Rodríguez',
        dni: '78901234',
        email: 'ana.rodriguez@empresa.com',
        password: '123456',
        rol: 'Admin',
        areaId: areas[3]._id,
      },
    ]);

    console.log('Trabajadores created');

    // Create campañas
    const campanas = await Campana.create([
      {
        nombre: 'Chequeo Médico Anual 2026',
        fechaInicio: new Date('2026-01-01'),
        fechaFin: new Date('2026-12-31'),
        estado: 'En curso',
      },
      {
        nombre: 'Campaña de Vacunación',
        fechaInicio: new Date('2026-06-01'),
        fechaFin: new Date('2026-06-30'),
        estado: 'Programada',
      },
      {
        nombre: 'Evaluación Postural',
        fechaInicio: new Date('2026-03-01'),
        fechaFin: new Date('2026-04-30'),
        estado: 'Finalizada',
      },
    ]);

    console.log('Campañas created');

    // Create asistencias
    const asistencias = await Asistencia.create([
      {
        trabajadorId: trabajadores[0]._id,
        fecha: new Date('2026-07-01'),
        observaciones: 'Chequeo general satisfactorio',
      },
      {
        trabajadorId: trabajadores[1]._id,
        fecha: new Date('2026-07-02'),
        observaciones: 'Se recomienda ergonomía',
      },
    ]);

    console.log('Asistencias created');

    console.log('✅ Seed data created successfully!');
    console.log('You can now log in with:');
    console.log('Admin: DNI 78901234, Password 123456');
    console.log('Responsable: DNI 78901234, Password 123456');
    console.log('Trabajador: DNI 78901234, Password 123456');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

// Run the seed
connectDB().then(seedData);
