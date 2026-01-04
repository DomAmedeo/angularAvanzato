import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{

  email?: string;
  password?: string;

  protected readonly title = signal('angularAvanzato');

 



  constructor(){console.log("sono il costruttore");}

  ngOnInit(){console.log("ngOnInit");
  }

  ngOnChanges(){console.log("ngOnChanges");
  }

  ngAfterViewInit(){console.log("ngAfterViewInit");
  }

  ngOnDestroy(){console.log("ngOnDestroy");
  }    


  
  
}
