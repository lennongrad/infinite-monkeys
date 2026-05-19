import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { Words } from '../words';
import { Data, TypewriterData } from '../data';
import { Typewriter } from '../typewriter/typewriter';

@Component({
  selector: 'app-header',
  imports: [Typewriter],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header {
  getPlayerTypewriter(){
    return this.dataService.playerTypewriter
  }

  getBananas(){
    return this.dataService.bananas
  }
  
  @HostListener('window:keydown', ['$event'])
  onKeyup(event: any) {
    this.dataService.onKeyup(event)
  }

  @HostListener('window:keydown.backspace', ['$event'])
  onBackspace(event: any){
    this.dataService.playerTypewriter.reset()
  }

  hack(){
    this.dataService.bananas *= this.dataService.bananas
  }

  constructor(private wordService: Words, private dataService: Data){  }
}
