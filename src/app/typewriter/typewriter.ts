import { Component, Input } from '@angular/core';
import { TypewriterData } from '../data';

@Component({
  selector: 'app-typewriter',
  imports: [],
  templateUrl: './typewriter.html',
  styleUrl: './typewriter.less',
})
export class Typewriter {
  @Input() data!: TypewriterData

  getLetters(){
    return this.data.letters
  }

  indexInWord(index: number): boolean{
    return index + this.data.getPlaceholderCount() >= this.data.size - this.data.lastLength
  }
}
