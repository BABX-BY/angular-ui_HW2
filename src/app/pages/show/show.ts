import { Component, model } from '@angular/core';
import { Router } from '@angular/router';
import { error } from 'console';

@Component({
  selector: 'app-show',
  imports: [],
  templateUrl: './show.html',
  styleUrl: './show.css',
})
export class Show {
  landmark: any;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();

    if (navigation?.extras.state && navigation.extras.state['landmarkData']) {
      this.landmark = navigation.extras.state['landmarkData'];
    } else {
      this.landmark = { errorMessage: 'ไม่พบข้อมูลสถานที่ท่องเที่ยว' };
      console.error('No landmark data found in navigation state.');
    }
  }
}
