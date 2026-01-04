import { Component, effect, input, model, output, signal } from '@angular/core';

interface MessageData{
  message: string;
}
@Component({
  selector: 'counter',
  imports: [],
  templateUrl: './counter.html',
  styles: `
  button{
    background-color: lightblue;
    padding: 10px;
    border: none;
    cursor: pointer;
    }
  .counter-section header {background-color: lightgray; padding: 10px}
  .counter-section footer {background-color: lightpink; padding: 10px}`,
})
export class Counter {
  title= input.required<string>()

  counter = signal(0)

  start = input(0)

  num = model(10)

  messageSent = output<MessageData>()
  sendMessage(){
    this.messageSent.emit({message: 'From child counter!'})
  }

  increaseNum(){
    this.num.update(v => v + 1)
  }

  increaseCounter(){
    this.counter.update(v => v + 1)
  }

  constructor(){
    effect(()=>this.counter.set(this.start()))
    effect(()=> console.log('Counter',this.counter()))
    effect(()=> console.log('Counter num',this.num()))
  }

  ngOnInit(){
    // this.counter.set(this.start());
  }

}
