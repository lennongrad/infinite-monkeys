import { ChangeDetectorRef, HostListener, Injectable } from '@angular/core';
import { Words } from './words';

export class TypewriterData {
  size = 3
  letters = ""

  lastLength = 0
  newWord: boolean = false

  getPlaceholderCount(){
    return this.size - this.letters.length
  }

  randomUppercaseLetter(): string {
    const charCode = Math.floor(Math.random() * 26) + 65; // A-Z
    return String.fromCharCode(charCode);
  }
  
  addRandomLetter(){
    this.addLetter(this.randomUppercaseLetter())
  }

  addLetter(letter: string){
    this.letters =  (this.letters + letter).slice(-this.size)
    var longestWord = this.wordsService.longestEndingWord(this.letters)
    
    if(longestWord != undefined){
      var length = longestWord?.length
      this.lastLength = length
      this.dataService.bananas += length
      this.newWord = !this.dataService.seenWords[length].includes(longestWord)

      if(this.newWord){
        this.dataService.bananas += Math.pow(2, length - 2) * 10
        this.dataService.seenWords[length].push(longestWord)
      }
    } else {
      this.newWord = false
      this.lastLength = 0
    }
  }

  reset(){
    this.letters = ""
  }

  constructor(newSize: number, private dataService: Data, private wordsService: Words){
    this.size = newSize
  }
}

export interface MonkeyLevels{
  speed: number,
  intelligence: number
}

export class MonkeyData{
  levels: MonkeyLevels = {
    speed: 1,
    intelligence: 3
  }

  timer = 100
  typewriter!: TypewriterData;

  getLevelUpgradeCost(level: keyof MonkeyLevels): number{
    return 10 * Math.pow(2, this.levels[level])
  }

  upgradeLevel(level: keyof MonkeyLevels){
    var cost = this.getLevelUpgradeCost(level)
    if(this.dataService.bananas >= cost){
      this.dataService.bananas -= cost
      this.levels[level] += 1
    }
  }

  getTypewriterSizeValue(): number{
    return this.levels.intelligence
  }

  getSpeedValue(): number{
    return this.levels.speed
  }

  tick(){
    this.timer -= this.getSpeedValue()
    this.typewriter.size = this.getTypewriterSizeValue()

    if(this.timer <= 0){
      this.typewriter.addRandomLetter()
      
      this.timer = 1000 * (1 + Math.random() * 0.25)
      if(this.typewriter.newWord){
        this.timer *= 2
      } else if(this.typewriter.lastLength != 0){
        this.timer *= 1.5
      }
    }
  }

  constructor(private dataService: Data, private wordsService: Words){
    this.typewriter = new TypewriterData(3, this.dataService, this.wordsService)
  }
}

@Injectable({
  providedIn: 'root',
})
export class Data {
  playerTypewriter!: TypewriterData
  monkeys: Array<MonkeyData> = []

  cdr!: ChangeDetectorRef

  bananas = 2

  seenWords: Array<Array<string>> = new Array(20).fill(null).map(() => [])

  getNextMonkeyCost(){
    return Math.pow(4, this.monkeys.length + 1) * 10
  }

  buyMonkey(){
    if(this.bananas >= this.getNextMonkeyCost()){
      this.bananas -= this.getNextMonkeyCost()
      this.addMonkey()
    }
  }
  
  onKeyup(event: KeyboardEvent) {
    let char = String.fromCharCode(event.which);
    if (/[a-z]/i.test(char)) {
      this.playerTypewriter.addLetter(char)
    }
  }

  tick(){
    this.monkeys.forEach(monkey => monkey.tick())

    this.cdr.detectChanges()
    setTimeout(() => this.tick(), 1)
  }

  addMonkey(){
    var newMonkey = new MonkeyData(this, this.wordsService)
    this.monkeys.push(newMonkey)
    return newMonkey
  }

  constructor(private wordsService: Words){
    this.playerTypewriter = new TypewriterData(10, this, this.wordsService)

    for(var i = 0; i < 10; i++){
      var testMonkey = this.addMonkey()
      testMonkey.levels.speed = Math.ceil(Math.random() * 10)
    }

    setTimeout(() => this.tick(), 1)
  }
}
