import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { Data } from './data';
import { Monkey } from './monkey/monkey';

@Component({
  selector: 'app-root',
  imports: [Header, Monkey],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  wordLength: number = 3

  getMonkeys() {
    return this.dataService.monkeys
  }

  getMonkeyCost(){
    return this.dataService.getNextMonkeyCost()
  }

  buyMonkey(){
    return this.dataService.buyMonkey()
  }

  getSeenWords(): Array<Array<string>>{
    return this.dataService.seenWords
  }

  constructor(private dataService: Data, private cdr: ChangeDetectorRef){
    this.dataService.cdr = this.cdr
  }
}
