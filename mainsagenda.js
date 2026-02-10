
let rubrica = {
  listaContatti: [
      {'nome': 'Nicola', 'telefono': '3331111111'},
      {'nome': 'Lorenzo', 'telefono': '3332222222'},
      {'nome': 'Paola', 'telefono': '3333333333'},
      {'nome': 'Jenny', 'telefono': '3334444444'}
  ],
  
      mostratuttiicontatti: function(){
        this.listaContatti.forEach(contatto =>{
            console.log(`${contatto.nome}: ${contatto.telefono}`);
        });
      },

      mostraunsolocontatto: function(nome){
        let contatto = rubrica.listaContatti.find(contatto => contatto.nome == nome)
        if(contatto){
            console.log(`contatto trovato: ${contatto.nome}: ${contatto.telefono}`);  
        }else{
            console.log(`contatto non trovato`);    
        }
      },

      aggiungiContatto: function(nome, telefono) {
        this.listaContatti.push({ nome: nome, telefono: telefono });
           console.log(`Contatto "${nome}" aggiunto con successo.`);
      },

      eliminareuncontatto: function(nome, numero){
        let contatto = rubrica.listaContatti.find(contatto => contatto.nome == nome)
        let index = this.listaContatti.indexOf(contatto)
        if(contatto){
            this.listaContatti.splice(index, 1)
            console.log(`contatto eliminato`);
        }else{
            this.listaContatti.push({nome: nome, telefono: numero})
            console.log(`contatto aggiunto`); 
        }
      },

      modificaContatto: function(nome, nuovoTelefono) {
    let contatto = this.listaContatti.find(contatto => contatto.nome == nome)
      if (contatto) {
      contatto.telefono = nuovoTelefono;
      console.log(`contatto modificato`)
    } else{
      console.log(`Contatto non trovato.`);
    }
  }
}
  rubrica.aggiungiContatto('Federica', '1245859');
  rubrica.mostratuttiicontatti()
  rubrica.mostraunsolocontatto(`Paola`)
  rubrica.eliminareuncontatto(nome, number)
  rubrica.modificaContatto(`Nicola`, 1233)
  rubrica.mostratuttiicontatti()
  
  