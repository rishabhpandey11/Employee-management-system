import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatTooltipModule} from '@angular/material/tooltip';


@Component({
  selector: 'app-landingpage',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterModule, MatCardModule , MatTooltipModule],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css'
})
export class Landingpage {

}
