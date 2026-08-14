import { Component, model } from '@angular/core';
import jsonData from '../../../assets/landmark.json';
import { Show } from '../show/show';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-landmarks',
  imports: [Show, FormsModule,],
  templateUrl: './landmarks.html',
  styleUrl: './landmarks.css',
})
export class Landmarks {

  landmarks = jsonData;
  landmarksData : any = model();
  country = model<string>('');

  constructor(private router: Router){
      console.log(this.landmarks);
      this.landmarksData.set(this.landmarks);
  }
  
  findOne(id: string) {
    const landmark = this.landmarks.filter((l) => l.idx === Number(id));
    console.log(landmark);
    this.landmarksData.set(landmark);
  }

  findByname(name: string) {
    // const keyword = Input;

    // // if(!keyword){
    // //   this.landmarksData.set(null); // หรือสั่ง reset ข้อมูลตั้งต้น
    // //   return;
    // // }
    
    // const landmark = this.landmarks.find((l) => l.name.includes(keyword.value) || l.idx === Number(keyword.value));
    
    const landmark = this.landmarks.filter((l) => l.name.toLowerCase().includes(name.toLowerCase()));
    console.log(landmark);
    this.landmarksData.set(landmark);
  }

  goToDetail(landmark: any) {
     console.log('Navigating to detail page for landmark:', landmark);
    this.router.navigate(['/show'], {
      state: { landmarkData: landmark }
    });
  }

  findByCountry(country: string) {
    const landmark = this.landmarks.filter((l) => l.country.includes(country));
    console.log(landmark);
    this.landmarksData.set(landmark);
  }

}


