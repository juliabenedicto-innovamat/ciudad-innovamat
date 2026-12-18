// EJEMPLO de casa (personas y proyectos inventados) para ver la plantilla sin montar nada.
// La mudanza lo sustituye por el datos.js de cada persona. Formato completo: plaza/casa.md.
(()=>{
const z=n=>String(n).padStart(2,'0');
const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return `${x.getFullYear()}-${z(x.getMonth()+1)}-${z(x.getDate())}`};
const hoy=d(0),ahora=new Date().toTimeString().slice(0,5);
window.CASA={
 idioma:'es',
 actualizado:`${hoy}T${ahora}`,
 persona:{nombre:'Nora Puig',rol:'Customer Success Manager',avatar:'avatar-3',edificios:['escuelas'],equipos:['producto','learning','supply']},
 parte:{fecha:hoy,puntos:[
  {ic:'🫵',t:'Antes de las 12: dale el OK al plan de formación de Montseny (Claude lo manda)',id:'e1'},
  {ic:'⏳',t:'Learning te debe el material de la sesión de familias desde hace 4 días',id:'e5'},
  {ic:'🫵',t:'Decide si la renovación de Sant Jordi va con descuento o sin él',id:'e2'}
 ]},
 calendarios:[{id:'trabajo',n:'Trabajo',color:'#2f7fd6'},{id:'escuelas',n:'Visitas',color:'#e8590c'},{id:'claude',n:'Recordatorios',color:'#f0b400'}],
 agenda:[
  {fecha:hoy,ini:'09:00',fin:'09:30',t:'Daily de Customer Success',cal:'trabajo',link:'https://calendar.google.com/',meet:'https://meet.google.com/',personas:['marc-soler','laia-roca']},
  {fecha:hoy,ini:'11:00',fin:'12:00',t:'Visita · Escuela Montseny',cal:'escuelas',link:'https://calendar.google.com/',notas:'https://docs.google.com/',personas:['pere-vidal']},
  {fecha:hoy,ini:'16:00',fin:'16:15',t:'📞 Llamar a la escuela Sant Jordi',cal:'claude'}
 ],
 equipos:[
  {id:'producto',n:'Producto',casa:'equipo-producto',color:'#e8590c'},
  {id:'learning',n:'Learning',casa:'equipo-learning',color:'#1971c2'},
  {id:'supply',n:'Supply',casa:'equipo-supply',color:'#b08900'}
 ],
 proyectos:[
  {id:'montseny',n:'Escuela Montseny',casa:'casa-escuela',color:'#e8590c',estado:'activo',sig:'Mandar el plan de formación de enero y cerrar fecha de la visita al aula.'},
  {id:'sant-jordi',n:'Escuela Sant Jordi',casa:'casa-escuela',color:'#2f9e44',estado:'activo',sig:'Decidir la propuesta de renovación y llamar el jueves.'},
  {id:'familias',n:'Sesión de familias',casa:'casa-ayuntamiento',color:'#8e44ad',estado:'activo',sig:'Esperando el material de Learning.'},
  {id:'material',n:'Pedido de material',casa:'casa-almacen',color:'#b08900',estado:'activo',sig:'Confirmar con Supply la entrega de manipulativos.'},
  {id:'web-escuelas',n:'Portal de escuelas',casa:'casa-obras',color:'#8a7d6b',estado:'obras',sig:'Empieza en febrero.'}
 ],
 tareas:[
  {id:'e1',p:'montseny',tipo:'ok',t:'Dale el OK al plan de formación de enero: Claude lo manda a la escuela',donde:'movil',tiempo:'2 min',enlace:'https://docs.google.com/',donde_abrir:'Doc'},
  {id:'e2',p:'sant-jordi',tipo:'decidir',t:'Decide cómo va la renovación de Sant Jordi',donde:'movil',tiempo:'2 min',opciones:['Con el 10 % de descuento','Sin descuento, con una formación extra','Lo hablo antes con mi responsable']},
  {id:'e3',p:'sant-jordi',tipo:'hacer',t:'Llama a la directora de Sant Jordi',donde:'coche',tiempo:'15 min',fecha:'jueves',quien:'Pere'},
  {id:'e4',p:'material',tipo:'hacer',equipo:'supply',t:'Confirma con Supply la fecha de entrega de los manipulativos',donde:'ordenador',tiempo:'15 min'},
  {id:'e5',p:'familias',tipo:'marcha',equipo:'learning',t:'Esperando el material de la sesión de familias',det:'Pedido hace 4 días.'},
  {id:'e6',p:'familias',tipo:'hacer',equipo:'producto',t:'Pregunta a Producto si la app enseñará el informe para familias',donde:'movil',tiempo:'2 min'},
  {id:'e7',p:'montseny',tipo:'hacer',t:'Prepara la visita al aula con el informe de uso',donde:'ordenador',cabeza:'pensar',tiempo:'1 h+'},
  {id:'e8',p:'montseny',tipo:'hecho',t:'Resumen de la reunión con el equipo directivo'}
 ],
 slack:'app',
 personas:[
  {id:'marc-soler',n:'Marc Soler',rol:'Head of Customer Success',prefiere:'slack',slack:'U000EJEMPLO1',mail:'marc@example.com',debes:[{t:'Informe trimestral de escuelas',fecha:d(-2)}],teDebe:[]},
  {id:'laia-roca',n:'Laia Roca',rol:'Didáctica',equipo:'learning',prefiere:'slack',slack:'U000EJEMPLO2',mail:'laia@example.com',wa:'+34600000000',debes:[],teDebe:[{t:'Material de la sesión de familias',fecha:d(-4),tarea:'e5'}]},
  {id:'pere-vidal',n:'Pere Vidal',rol:'Director de la escuela Montseny',prefiere:'mail',mail:'pere@example.com',tel:'+34600000000',debes:[],teDebe:[]},
  {id:'ona-serra',n:'Ona Serra',rol:'Product Manager',equipo:'producto',prefiere:'slack',slack:'U000EJEMPLO3',debes:[],teDebe:[]},
  {id:'jordi-pons',n:'Jordi Pons',rol:'Planificación de supply',equipo:'supply',prefiere:'mail',mail:'jordi@example.com',debes:[],teDebe:[{t:'Fecha de entrega de manipulativos',fecha:d(-1)}]}
 ],
 diario:[{dia:'Ayer',resumen:'Reunión con Montseny y plan de formación encargado a Claude.'}],
 archivo:['Escuela Les Fonts — renovación cerrada']
};})();
