const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PUERTO = process.env.PORT || 3000;
const ARCHIVO_DB = path.join(__dirname, 'db.json');
const CARPETA_WEB = path.join(__dirname, '..', 'dist', 'liga-deportiva', 'browser');

app.use(express.json());

function leerDB() {
  return JSON.parse(fs.readFileSync(ARCHIVO_DB, 'utf-8'));
}

function guardarDB(db) {
  fs.writeFileSync(ARCHIVO_DB, JSON.stringify(db, null, 2));
}

function siguienteId(coleccion) {
  return coleccion.length ? Math.max(...coleccion.map((e) => e.id)) + 1 : 1;
}

function cifrarPassword(password) {
  const sal = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, sal, 64).toString('hex');
  return `${sal}:${hash}`;
}

function passwordCorrecta(password, guardada) {
  const [sal, hash] = guardada.split(':');
  const calculado = crypto.scryptSync(password, sal, 64);
  return crypto.timingSafeEqual(calculado, Buffer.from(hash, 'hex'));
}

function sinPassword(usuario) {
  const { password, ...resto } = usuario;
  return resto;
}

const FORMATO_RESULTADO = /^\d+-\d+$/;

function validarPartido(datos, db) {
  const local = db.equipos.find((e) => e.id === Number(datos.localId));
  const visitante = db.equipos.find((e) => e.id === Number(datos.visitanteId));
  if (!local || !visitante) return 'Tienes que elegir los dos equipos';
  if (local.id === visitante.id) return 'Un equipo no puede jugar contra sí mismo';
  if (local.deporte !== visitante.deporte) return 'Los dos equipos tienen que ser del mismo deporte';
  if (!db.arbitros.some((a) => a.id === Number(datos.arbitroId))) return 'Tienes que elegir un árbitro';
  if (!datos.fecha || isNaN(new Date(datos.fecha))) return 'La fecha no es válida';
  if (datos.resultado && !FORMATO_RESULTADO.test(datos.resultado)) {
    return 'El resultado debe tener el formato 2-1';
  }
  return null;
}

for (const coleccion of ['equipos', 'jugadores', 'arbitros', 'noticias', 'clasificaciones']) {
  app.get(`/api/${coleccion}`, (req, res) => {
    res.json(leerDB()[coleccion]);
  });
}

app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ mensaje: 'Faltan el usuario o la contraseña' });
  }
  const encontrado = leerDB().usuarios.find(
    (u) => u.usuario.toLowerCase() === String(usuario).trim().toLowerCase()
  );
  if (!encontrado || !passwordCorrecta(String(password), encontrado.password)) {
    return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
  }
  res.json(sinPassword(encontrado));
});

app.post('/api/usuarios', (req, res) => {
  const db = leerDB();
  const { nombre, usuario, password, tipo } = req.body;
  const equipoId = req.body.equipoId != null ? Number(req.body.equipoId) : null;
  const arbitroId = req.body.arbitroId != null ? Number(req.body.arbitroId) : null;

  if (!nombre || !usuario || !password || !tipo) {
    return res.status(400).json({ mensaje: 'Rellena todos los campos' });
  }
  if (!['normal', 'capitán', 'árbitro'].includes(tipo)) {
    return res.status(400).json({ mensaje: 'Tipo de usuario no válido' });
  }
  const nombreUsuario = String(usuario).trim().toLowerCase();
  if (db.usuarios.some((u) => u.usuario.toLowerCase() === nombreUsuario)) {
    return res.status(409).json({ mensaje: 'Ese nombre de usuario ya existe' });
  }
  if ((tipo === 'normal' || tipo === 'capitán') && !db.equipos.some((e) => e.id === equipoId)) {
    return res.status(400).json({ mensaje: 'Tienes que elegir tu equipo' });
  }
  if (tipo === 'capitán' && db.usuarios.some((u) => u.tipo === 'capitán' && u.equipoId === equipoId)) {
    return res.status(409).json({ mensaje: 'Ese equipo ya tiene un capitán registrado' });
  }
  if (tipo === 'árbitro' && !db.arbitros.some((a) => a.id === arbitroId)) {
    return res.status(400).json({ mensaje: 'Tienes que elegir tu ficha de árbitro' });
  }

  const nuevo = {
    id: siguienteId(db.usuarios),
    nombre: String(nombre).trim(),
    usuario: nombreUsuario,
    password: cifrarPassword(String(password)),
    tipo,
    equipoId: tipo === 'normal' || tipo === 'capitán' ? equipoId : null,
    arbitroId: tipo === 'árbitro' ? arbitroId : null,
  };
  db.usuarios.push(nuevo);
  guardarDB(db);
  res.status(201).json(sinPassword(nuevo));
});

app.get('/api/partidos', (req, res) => {
  let partidos = leerDB().partidos;
  const { equipoId, arbitroId, estado } = req.query;
  if (equipoId) {
    partidos = partidos.filter(
      (p) => p.localId === Number(equipoId) || p.visitanteId === Number(equipoId)
    );
  }
  if (arbitroId) partidos = partidos.filter((p) => p.arbitroId === Number(arbitroId));
  if (estado) partidos = partidos.filter((p) => p.estado === estado);
  res.json(partidos);
});

app.post('/api/partidos', (req, res) => {
  const db = leerDB();
  const error = validarPartido(req.body, db);
  if (error) return res.status(400).json({ mensaje: error });

  const local = db.equipos.find((e) => e.id === Number(req.body.localId));
  const partido = {
    id: siguienteId(db.partidos),
    deporte: local.deporte,
    jornada: Number(req.body.jornada) || 1,
    localId: Number(req.body.localId),
    visitanteId: Number(req.body.visitanteId),
    arbitroId: Number(req.body.arbitroId),
    fecha: req.body.fecha,
    ubicacion: req.body.ubicacion || 'Instalaciones del instituto',
    resultado: null,
    resultadoLocal: null,
    resultadoVisitante: null,
    estado: 'programado',
  };
  db.partidos.push(partido);
  guardarDB(db);
  res.status(201).json(partido);
});

app.put('/api/partidos/:id', (req, res) => {
  const db = leerDB();
  const partido = db.partidos.find((p) => p.id === Number(req.params.id));
  if (!partido) return res.status(404).json({ mensaje: 'Partido no encontrado' });

  const datos = { ...partido, ...req.body };
  const error = validarPartido(datos, db);
  if (error) return res.status(400).json({ mensaje: error });

  partido.deporte = db.equipos.find((e) => e.id === Number(datos.localId)).deporte;
  partido.jornada = Number(datos.jornada) || 1;
  partido.localId = Number(datos.localId);
  partido.visitanteId = Number(datos.visitanteId);
  partido.arbitroId = Number(datos.arbitroId);
  partido.fecha = datos.fecha;
  partido.ubicacion = datos.ubicacion;

  if (datos.resultado) {
    partido.resultado = datos.resultado;
    partido.estado = 'finalizado';
  } else {
    partido.resultado = null;
    if (partido.estado === 'finalizado') partido.estado = 'programado';
  }
  guardarDB(db);
  res.json(partido);
});

app.patch('/api/partidos/:id/resultado', (req, res) => {
  const db = leerDB();
  const partido = db.partidos.find((p) => p.id === Number(req.params.id));
  const { resultado } = req.body;
  const equipoId = Number(req.body.equipoId);

  if (!partido) return res.status(404).json({ mensaje: 'Partido no encontrado' });
  if (!FORMATO_RESULTADO.test(resultado || '')) {
    return res.status(400).json({ mensaje: 'El resultado debe tener el formato 2-1' });
  }
  if (new Date(partido.fecha) > new Date()) {
    return res.status(400).json({ mensaje: 'El partido todavía no se ha jugado' });
  }
  if (partido.estado === 'finalizado') {
    return res.status(400).json({ mensaje: 'Este partido ya tiene un resultado definitivo' });
  }

  if (equipoId === partido.localId) {
    partido.resultadoLocal = resultado;
  } else if (equipoId === partido.visitanteId) {
    partido.resultadoVisitante = resultado;
  } else {
    return res.status(400).json({ mensaje: 'Tu equipo no juega este partido' });
  }

  if (partido.resultadoLocal && partido.resultadoVisitante) {
    if (partido.resultadoLocal === partido.resultadoVisitante) {
      partido.resultado = partido.resultadoLocal;
      partido.estado = 'finalizado';
    } else {
      partido.estado = 'revision';
    }
  }
  guardarDB(db);
  res.json(partido);
});

app.use('/api', (req, res) => {
  res.status(404).json({ mensaje: 'Ruta de la API no encontrada' });
});

if (fs.existsSync(CARPETA_WEB)) {
  app.use(express.static(CARPETA_WEB));
  app.use((req, res) => res.sendFile(path.join(CARPETA_WEB, 'index.html')));
} else {
  app.get('/', (req, res) =>
    res.send('API funcionando. Ejecuta "npm run build" para servir también la web.')
  );
}

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
