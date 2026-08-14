import { Component, model } from '@angular/core';
import jsonData from '../../../assets/landmark.json';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landmarks',
  imports: [FormsModule],
  templateUrl: './landmarks.html',
  styleUrl: './landmarks.css',
})
export class Landmarks {

  landmarks = jsonData;
  landmarksData: any = model();
  country = model<string>('');

  constructor(private router: Router) {
    this.landmarksData.set(this.landmarks);
  }

  findOne(id: string) {
    const landmark = this.landmarks.filter((l) => l.idx === Number(id));
    this.landmarksData.set(landmark);
  }

  findByname(name: string) {
    const landmark = this.landmarks.filter((l) =>
      l.name.toLowerCase().includes(name.toLowerCase()),
    );
    this.landmarksData.set(landmark);
  }

  goToDetail(landmark: any) {
    this.router.navigate(['/show'], {
      state: { landmarkData: landmark },
    });
  }

  findByCountry(country: string) {
    const landmark = this.landmarks.filter((l) => l.country.includes(country));
    this.landmarksData.set(landmark);
  }

  clearSearch() {
    this.landmarksData.set(this.landmarks);
    this.country.set('');
  }
}
