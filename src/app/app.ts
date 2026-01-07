import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScoreBoardComponent } from './score-board/score-board'; // <--- Adjusted path

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ScoreBoardComponent], 
  templateUrl: './app.html',  // <--- Matches your filename
  styleUrls: ['./app.css']    // <--- Matches your filename
})
export class AppComponent {
  title = 'WELCOME TO CRICKET SCORE MONITORING';
}