import { Component, Input } from '@angular/core';
import { MonkeyData, MonkeyLevels } from '../data';
import { Typewriter } from "../typewriter/typewriter";

@Component({
  selector: 'app-monkey',
  imports: [Typewriter],
  templateUrl: './monkey.html',
  styleUrl: './monkey.less',
})
export class Monkey {
  @Input() monkey!: MonkeyData

  getLevelTypes(): Array<keyof MonkeyLevels>{
    return ["intelligence", "speed"]
  }
}
