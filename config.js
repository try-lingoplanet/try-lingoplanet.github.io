/* جرّب لينجو بلانت · settings (its own Firebase project, separate from every other app) */
window.TRY_CONFIG = {
  owner: 'diaamagdy4112000@gmail.com',      // sees the dashboard and changes its settings
  days: 7,                                  // length of the free trial (also fixed in firestore.rules)
  phones: [{ name: 'أدمن لينجو بلانت', phone: '01080402572' }],   // used until numbers are saved from the dashboard
  // public web settings of the trial's own Firebase project; what protects the data is firestore.rules
  firebase: { apiKey: 'AIzaSyCSFNfql_E6O6LiKILv7yShA_l9xnrVqJE', authDomain: 'try-lingo-planet.firebaseapp.com', projectId: 'try-lingo-planet', storageBucket: 'try-lingo-planet.firebasestorage.app', messagingSenderId: '80864285186', appId: '1:80864285186:web:fa1f525b73a7e4068d8d1b' }
};
