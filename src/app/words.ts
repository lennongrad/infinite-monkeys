import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class Words {
  words!: Array<Array<string>>

  longestEndingWord(text: string): string | null {
    const tokens = text.trim().split(/\s+/);
    const lastWord = tokens[tokens.length - 1];

    // Check from longest possible length down to shortest
    for (let len = this.words.length; len > 0; len--) {
      const list = this.words[len - 1];
      if (!list || list.length === 0) continue;

      for (const word of list) {
        if (lastWord.endsWith(word)) {
          return word;
        }
      }
    }

    return null;
  }

  constructor(private http: HttpClient){
    this.http.get<any>("words.json").subscribe((data: any) => {
      this.words = data
      console.log(this.words)
    });
  }
}
