// ===== CLIENT DETAILS: edit these =====
const SITE = {
  name: 'Top Carbide Tools',
  whatsapp: '',  // DEMO: empty lets you pick any contact. Real one: country code + number, digits only
  // Dummy details: replace all four before launch
  phone: 'Phone: +91 00000 00000', email: 'Email: demo@example.com',
  address: 'Address: XXXX', gst: 'XXXX',
  // DEMO button links: replace all four with real ones before launch
  call: '+910000000000',
  mail: 'demo@example.com',
  facebook: 'https://www.facebook.com/',    // full page address
  instagram: 'https://www.instagram.com/'   // full page address
};
// ===== SAMPLE CATALOGUE: replace with the client's real range =====
// To use a real photo: save it in the images folder and add  photo:'images/NAME.jpg'  to the product.
const FAMILIES = [
  {id:'TNMG', group:'Turning', shape:'T', title:'TNMG turning inserts', text:'Triangle, double sided, 6 cutting edges.', codes:['TNMG 160404','TNMG 160408','TNMG 160412','TNMG 220404','TNMG 220408','TNMG 220412']},
  {id:'CNMG', group:'Turning', shape:'C', title:'CNMG turning inserts', text:'80° rhombic, double sided, for turning and facing.', codes:['CNMG 120404','CNMG 120408','CNMG 120412','CNMG 160612','CNMG 190612']},
  {id:'WNMG', group:'Turning', shape:'W', title:'WNMG turning inserts', text:'80° trigon, double sided, 6 cutting edges.', codes:['WNMG 060404','WNMG 060408','WNMG 080404','WNMG 080408','WNMG 080412']},
  {id:'DNMG', group:'Turning', shape:'D', title:'DNMG turning inserts', text:'55° rhombic, double sided, for profiling.', codes:['DNMG 110404','DNMG 110408','DNMG 150404','DNMG 150408','DNMG 150604','DNMG 150608','DNMG 150612']},
  {id:'SNMG', group:'Turning', shape:'S', title:'SNMG turning inserts', text:'Square, double sided, 8 cutting edges.', codes:['SNMG 120404','SNMG 120408','SNMG 120412','SNMG 150612','SNMG 190612']},
  {id:'VNMG', group:'Turning', shape:'V', title:'VNMG turning inserts', text:'35° rhombic, for fine profiles and tight access.', codes:['VNMG 160404','VNMG 160408','VNMG 160412']},
  {id:'CCMT', group:'Turning', shape:'C', title:'CCMT turning inserts', text:'80° rhombic, 7° clearance, single sided.', codes:['CCMT 060204','CCMT 09T304','CCMT 09T308','CCMT 120408']},
  {id:'TCMT', group:'Turning', shape:'T', title:'TCMT turning inserts', text:'Triangle, 7° clearance, single sided.', codes:['TCMT 110204','TCMT 16T304','TCMT 16T308']},
  {id:'DCMT', group:'Turning', shape:'D', title:'DCMT turning inserts', text:'55° rhombic, 7° clearance, single sided.', codes:['DCMT 070204','DCMT 11T304','DCMT 11T308']},
  {id:'VBMT', group:'Turning', shape:'V', title:'VBMT turning inserts', text:'35° rhombic, 5° clearance, single sided.', codes:['VBMT 160404','VBMT 160408']},
  {id:'TPKN', group:'Milling', shape:'T', title:'TPKN milling inserts', text:'Triangle, no hole, 3 cutting edges.', codes:['TPKN 1603PDR','TPKN 2204PDR'], photo:'images/tpkn.jpg'},
  {id:'SPKN', group:'Milling', shape:'S', title:'SPKN milling inserts', text:'Square, no hole, 4 cutting edges.', codes:['SPKN 1203EDR','SPKN 1504EDR']},
  {id:'endmill', group:'Solid carbide', tool:'mill', title:'Solid carbide end mills', text:'Tell us the diameter, flutes and length.', codes:['Solid carbide end mill']},
  {id:'drill', group:'Solid carbide', tool:'drill', title:'Solid carbide drills', text:'Tell us the diameter and drilling depth.', codes:['Solid carbide drill']},
  {id:'burr', group:'Solid carbide', tool:'burr', title:'Rotary burrs', text:'Tell us the head shape and shank size.', codes:['Rotary burr']},
  {id:'rod', group:'Solid carbide', tool:'rod', title:'Carbide rods', text:'Tell us the diameter and length.', codes:['Carbide rod']}
];
