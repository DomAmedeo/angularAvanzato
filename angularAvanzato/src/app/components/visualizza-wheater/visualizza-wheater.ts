import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, WritableSignal } from '@angular/core';
import { Meteo } from '../../interface/Meteo';

  // changeDetection: ChangeDetectionStrategy.OnPush serve per evirare rendering superflui

@Component({
  selector: 'app-visualizza-wheater',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './visualizza-wheater.html',
  styleUrl: './visualizza-wheater.css',
})
export class VisualizzaWheater {

  http= inject(HttpClient)

  //vecchio metodo per prendere valori in input
  // @Input() city: string | undefined;

  //ora vediamo i signal input (proprieta ricevute in input saranno automaticamente dei signals)
  city= input.required<string>({alias: 'location'});
  meteo : WritableSignal<Meteo | null> = signal (null);
  //utilizziamo proprietà compted per recuperare il valore di meteo ogni volta che cambia
  temperature = computed(()=>this.meteo()?.main.temp)

  label= computed(()=>this.city().toUpperCase())

  //utiliziamo nel costruttore la funzione effect:
  //che viene invocata ogni volta cambia ogni volta che un signal al suo interno cambia 
  constructor(){
    effect(() =>{
      if(!this.city()) return;
      console.log('changed', this.city())
      this.http.get<Meteo>(`https://api.openweathermap.org/data/2.5/weather?q=${this.city()}&units=metric&APPID=eb03b1f5e5afb5f4a4edb40c1ef2f534`)
      .subscribe((res : Meteo)=>{this.meteo.set(res)})
    })
  }
}
