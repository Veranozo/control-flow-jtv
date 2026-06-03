
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
 standalone:true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
interface Item {id: number; nombre: string; precio:number;}
export class App {
 usuarioLogueado: boolean =false
 botonLog() : void {
  this.usuarioLogueado = !this.usuarioLogueado;}
  

  productos : Item [] = [
    {id:1,nombre:"pala",precio:40000},
    {id:2,nombre:"auriculares",precio:60000},
    {id:3,nombre:"puerta",precio:50000},
    {id:4,nombre:"cinta",precio:5000}
  ]
  vaciarLista() : void {
    this.productos=[]
  }
 busqueda:string = '';

 get productosFiltrados(): Item [] 
 if (this.busqueda) {
  
 }
}

