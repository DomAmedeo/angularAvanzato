import { Component, computed, effect, inject, linkedSignal, Signal, signal, WritableSignal } from '@angular/core';
import { VisualizzaWheater } from '../visualizza-wheater/visualizza-wheater';
import { Counter } from '../../services/counter';

@Component({
  selector: 'app-wheater',
  imports: [VisualizzaWheater],
  templateUrl: './wheater.html',
  styleUrl: './wheater.css',
})
export class Wheater {
  //iniettiamo il service couner altrimenti non lo legge nel template:
  counter= inject(Counter)


  // city = signal<string>('')


  //stesso comportamento ma più chiaro ed elegante:
  //utilizziamo WritebleSignal:
  //per rendere ancora piu specifica in fase di dichiarazione che possiamo utilizzare:
  //i metodi di aggiornamento e scrittura in quel signal
  city : WritableSignal<string>= signal('')


  // constructor(c : Counter){
  //   effect(()=>{c.counter()})
  // }
  
  //prova update e set
  //utilizzando solo Signal => noi abbiamo solo accesso al valore 
  //utlilizzando invece WritableSignal => aggiungiamo all accesso del valore anche i metodi di mutazioni (ES set update)

  //utlilizzare solo Signal può esserci utile per:
  //una strategia d'incapsulamento di un Signal per fare in modo di esporre la forma in sola lettura 
  // e manterìnere all'interno di una Classe/Logica forma in scrittura
  //Immagina Service Angular e di proteggere un signal per evitare che viene modficato dall'esterno: 
  // Possiamo Esporre solo la parte di tipo Signal e mantenere internamente la parte di WritebleSignal
  n : WritableSignal<number | null>= signal(10)
  m : WritableSignal<number | null>= signal(10)

  setValue(v: number){
    this.n.set(v)
  }

  //as number lo usiamo per tipizzare oldV in cui affermiamo a TS che esso avrà sempre un valore numerico
  updateValue(v:number){
    this.n.update(oldV => oldV as number+ v)
  }
  //computed ritorna solo modifiche apportate ad il signal che ha dentro di lui (Come Demone in Ascolto) no set e update su computed
  doubleN = computed(() => this.n() as number* 2)


  //reattivita profonda : stutture dati
  // DeepReactivity 
  // nel Signal possiamo usare non solo dei tipi primitivi ma anche dei tipi Oggetti e Array (possibile annidamento)

  user = signal({
    fullname: 'Mario Rossi',
    info: {
      age: 20,
      city: 'Roma'
    }
  })
  
  // changeUserInfo(){
  //   this.user().info.city ="Milano"
  // }

    //non c'è Deep Reactivity perchè si applica solo al template
  //nessuna notifica automatica di cambiamento
  //computed non si aggiorna, effect non scatta

  //la reattivita derivata non scatta modificando il valore di city
  cityUC = computed(() => this.user().info.city.toUpperCase())

  //nel template vediamo la modifica ma nel computed e effect non viene tracciata
  constructor(){
    effect(()=> console.log("cityUC", this.cityUC()))
  }

  //modifiche in sync in tutte le parti del codice:
  //1- set nuovo valore all'user, cosi Angular vede la modifica del valore
    changeUserInfo(){
      //con set
      // this.user.set({
      //   ...this.user(),
      //   info:{
      //     ...this.user().info,
      //     city:'Milano'
      //   }
      // })

      //con update
      this.user.update(u =>{
        return{...u, info:{...u.info, city:'Milano'}}
      })
  }

  //LinkedSignals consentono di calcolare un valore derivato a partire da uno o piu signal, 
  // e opzionalmente di aggiornare un signal di origine partendo da un valore derivato, 
  // o di accedere al valore precedente dia dal signal di origine sial dal signal derivato
  // di base si comportano come computed
  // n2 = linkedSignal(()=> this.n() as number * 3)


  // n2 = linkedSignal({
  //   source: this.n,
  //   computation: (source, prev)=>{
  //     console.log('n', source);
  //     console.log('n (prev)', prev?.source);
  //     console.log('n2 (prev)', prev?.value);

  //     return source as number * 3;
  //   }
  // })

  //monitorare letteraloggetto
  
  n2 = linkedSignal<{
    n: number | null,
    m: number | null
  }, number>({
    source: () =>({n: this.n(), m: this.m()}),
    computation: ({n,m}, prev)=>{
      console.log('n', n);
      console.log('m', m);
      console.log('n (prev)', prev?.source);
      console.log('n2 (prev)', prev?.value);

      return n as number * 3;
    }
  })
  
  n3 = linkedSignal<number | null, number>({
    source : this.m,
    computation: (s,p) =>{
      return s as number * 10;
    }
  })

}
