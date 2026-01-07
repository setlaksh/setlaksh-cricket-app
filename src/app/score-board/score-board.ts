import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-score-board',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './score-board.html', // <--- Matches your filename
  styleUrls: ['./score-board.css']   // <--- Matches your filename
})
export class ScoreBoardComponent {

  @Input() appTitle: string = '';

  overs: number = 5;
  balls: number = 30;
  wickets: number = 10;
  currentRun: number = 0;
  target: any = null; 
  need: number = 0;

  onTargetChange() {
    if (this.target) {
      this.need = this.target - this.currentRun;
    }
  }

  addRun(runScored: number) {
    if (!this.target) {
      alert("Please Set the Target Score First!");
      return;
    }

    this.balls--;
    this.currentRun += runScored;
    this.need -= runScored;

    if (this.balls % 6 === 0) {
      this.overs--;
    }

    if (this.currentRun > 0 && this.currentRun % 3 === 0) {
      this.wickets--;
    }

    this.checkGameStatus();
  }

  checkGameStatus() {
    if (this.need <= 0 && this.balls >= 0 && this.wickets > 0) {
      setTimeout(() => {
        alert("Match Won!");
        this.resetGame();
      }, 100);
    }
    else if (this.need > 0 && (this.balls === 0 || this.wickets === 0)) {
      setTimeout(() => {
        alert("Match Lost");
        this.resetGame();
      }, 100);
    }
  }

  resetGame() {
    this.overs = 0;
    this.balls = 0;
    this.wickets = 0;
    this.target = 0;
    this.need = 0;
    this.currentRun = 0;
  }
}