import { Component } from '@angular/core';
import { Iitems } from './shared/models/items';
import { items } from './shared/const/items';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'inputDecorator-1';

  msgForChild :string = "Every day is a chance to learn and grow."

  itemArr : Array<Iitems> = items

}
