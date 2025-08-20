import { Component } from '@angular/core';
import { SectionComponent } from '../section/section.component';
import { TitleComponent } from '../title/title.component';
@Component({
  selector: 'app-main',
  imports: [SectionComponent,TitleComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {

}
