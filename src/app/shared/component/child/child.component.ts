import { Component, Input, OnInit } from '@angular/core';
import { Iitems } from '../../models/items';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() getmsg !:string
  @Input() getItem :any 

}
